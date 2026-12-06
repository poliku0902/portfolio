import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve(import.meta.dirname, '..');
const DIST = path.join(ROOT, 'dist');
const OUT_DIR = process.env.SHOTS_DIR
  ? path.resolve(process.env.SHOTS_DIR)
  : path.join(ROOT, '.shots');

fs.mkdirSync(OUT_DIR, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let filePath = path.join(DIST, decodeURIComponent(reqUrl.pathname));
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(DIST, 'index.html');
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function scrollEntirePage(page) {
  await page.evaluate(async () => {
    const step = Math.max(300, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 90));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((r) => setTimeout(r, 250));
    window.scrollTo(0, 0);
    await new Promise((r) => setTimeout(r, 250));
  });
}

async function run() {
  const { server, port } = await startServer();
  const baseUrl = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch();
  const errors = [];

  try {
    const widths = [1440, 900, 390];
    const themes = ['light', 'dark'];

    for (const theme of themes) {
      for (const width of widths) {
        const height = width === 390 ? 844 : 900;
        const context = await browser.newContext({
          viewport: { width, height },
          colorScheme: theme,
          deviceScaleFactor: 1,
        });
        const page = await context.newPage();

        page.on('console', (msg) => {
          if (msg.type() === 'error') errors.push(`[console ${theme}/${width}] ${msg.text()}`);
        });
        page.on('pageerror', (err) => {
          errors.push(`[pageerror ${theme}/${width}] ${err.message}`);
        });
        page.on('requestfailed', (req) => {
          const errText = req.failure()?.errorText ?? '';
          // Video byte-range aborts on fast navigation are expected in headless Chromium
          if (errText.includes('ERR_ABORTED') && /\.(mp4|webm)$/i.test(req.url())) return;
          errors.push(`[net ${theme}/${width}] ${req.url()} -> ${errText}`);
        });

        await page.addInitScript((t) => {
          window.localStorage.setItem('theme', t);
        }, theme);

        await page.goto(baseUrl, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);

        // Above-the-fold shot first
        const foldPath = path.join(OUT_DIR, `portfolio-${width}-${theme}-fold.png`);
        await page.screenshot({ path: foldPath, fullPage: false });

        // Trigger all scroll reveals & lazy images
        await scrollEntirePage(page);
        await page.waitForTimeout(350);

        const checks = await page.evaluate(() => {
          const overflow =
            document.documentElement.scrollWidth > document.documentElement.clientWidth;
          const imgs = Array.from(document.querySelectorAll('img')).map((img) => ({
            src: img.getAttribute('src'),
            complete: img.complete,
            naturalWidth: img.naturalWidth,
          }));
          const brokenImgs = imgs.filter((i) => !i.complete || i.naturalWidth === 0);
          const appliedTheme = document.documentElement.dataset.theme;
          const h1Count = document.querySelectorAll('h1').length;
          return { overflow, brokenImgs, appliedTheme, h1Count, totalImgs: imgs.length };
        });

        if (checks.overflow) {
          errors.push(`[overflow ${theme}/${width}] Horizontal overflow detected`);
        }
        if (checks.brokenImgs.length > 0) {
          errors.push(
            `[images ${theme}/${width}] Broken images: ${JSON.stringify(checks.brokenImgs)}`,
          );
        }
        if (checks.appliedTheme !== theme) {
          errors.push(`[theme ${theme}/${width}] Expected ${theme}, got ${checks.appliedTheme}`);
        }
        if (checks.h1Count !== 1) {
          errors.push(`[a11y ${theme}/${width}] Expected 1 h1, found ${checks.h1Count}`);
        }

        const fullPath = path.join(OUT_DIR, `portfolio-${width}-${theme}-full.png`);
        await page.screenshot({ path: fullPath, fullPage: true });
        console.log(
          `Captured ${width}px (${theme}) -> fold + full | imgs=${checks.totalImgs} broken=${checks.brokenImgs.length} overflow=${checks.overflow}`,
        );

        await context.close();
      }
    }

    // Functional interaction verification (theme toggle persistence, lightbox focus trap + Esc, copy email)
    const ctx = await browser.newContext({
      viewport: { width: 1280, height: 800 },
      colorScheme: 'light',
      permissions: ['clipboard-read', 'clipboard-write'],
    });
    const page = await ctx.newPage();
    await page.goto(baseUrl, { waitUntil: 'networkidle' });

    // Theme toggle + reload persistence
    await page.getByRole('button', { name: /Switch to dark theme/i }).click();
    const afterToggle = await page.evaluate(() => ({
      dom: document.documentElement.dataset.theme,
      ls: localStorage.getItem('theme'),
    }));
    if (afterToggle.dom !== 'dark' || afterToggle.ls !== 'dark') {
      errors.push(`[interaction] Theme toggle failed: ${JSON.stringify(afterToggle)}`);
    }
    await page.reload({ waitUntil: 'networkidle' });
    const afterReload = await page.evaluate(() => document.documentElement.dataset.theme);
    if (afterReload !== 'dark') {
      errors.push(`[interaction] Theme did not persist across reload: ${afterReload}`);
    }

    // Lightbox open + focus trap + Escape close
    await page.getByRole('button', { name: /Enlarge AURA One/i }).first().click();
    const dialogVisible = await page.getByRole('dialog').isVisible();
    if (!dialogVisible) errors.push('[interaction] Lightbox did not open');
    await page.waitForTimeout(80);
    await page.keyboard.press('Tab');
    const focusStayedInDialog = await page.evaluate(() => {
      const dialog = document.querySelector('[role="dialog"]');
      return Boolean(dialog && dialog.contains(document.activeElement));
    });
    if (!focusStayedInDialog) {
      errors.push('[interaction] Lightbox focus trap failed on Tab');
    }
    await page.keyboard.press('Escape');
    await page.waitForTimeout(260);
    const dialogAfterEsc = await page.getByRole('dialog').count();
    if (dialogAfterEsc !== 0) errors.push('[interaction] Lightbox did not close on Escape');

    // Copy email
    await page.getByRole('button', { name: /Copy email/i }).click();
    await page.waitForTimeout(150);
    const statusText = await page.getByRole('status').textContent();
    if (!statusText?.includes('copied')) {
      errors.push(`[interaction] Copy email feedback missing: "${statusText}"`);
    }
    await ctx.close();

    // Mobile drawer focus + Esc check
    const mCtx = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const mPage = await mCtx.newPage();
    await mPage.goto(baseUrl, { waitUntil: 'networkidle' });
    await mPage.getByRole('button', { name: /Open menu/i }).click();
    const mNavVisible = await mPage.locator('#mobile-nav').isVisible();
    if (!mNavVisible) errors.push('[interaction] Mobile menu did not open');
    await mPage.waitForTimeout(80);
    const focusInsideDrawer = await mPage.evaluate(() => {
      const drawer = document.querySelector('#mobile-nav');
      return Boolean(drawer && drawer.contains(document.activeElement));
    });
    if (!focusInsideDrawer) errors.push('[interaction] Mobile drawer did not move focus on open');
    await mPage.keyboard.press('Escape');
    await mPage.waitForTimeout(250);
    const mNavCount = await mPage.locator('#mobile-nav').count();
    if (mNavCount !== 0) errors.push('[interaction] Mobile menu did not close on Escape');
    await mCtx.close();

    // Reduced motion smoke check
    const rmCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const rmPage = await rmCtx.newPage();
    await rmPage.goto(baseUrl, { waitUntil: 'networkidle' });
    const rmChecks = await rmPage.evaluate(() => ({
      sections: document.querySelectorAll('section').length,
      videos: document.querySelectorAll('video').length,
    }));
    if (rmChecks.sections < 5) errors.push('[reduced-motion] Unexpected section count');
    if (rmChecks.videos !== 0) {
      errors.push(`[reduced-motion] Expected 0 <video> elements, found ${rmChecks.videos}`);
    }
    await rmCtx.close();

    if (errors.length > 0) {
      console.error('Verification failures:\n' + errors.join('\n'));
      process.exitCode = 1;
    } else {
      console.log(`All checks passed! Screenshots saved to: ${OUT_DIR}`);
    }
  } finally {
    await browser.close();
    server.close();
  }
}

run();
