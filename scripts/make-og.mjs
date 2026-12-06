import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_IMAGES = path.join(ROOT, 'public', 'images');
const NODE_MODULES = path.join(ROOT, 'node_modules');

function toDataUri(filePath, mime) {
  const buf = fs.readFileSync(filePath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

async function run() {
  const auraOneUri = toDataUri(path.join(PUBLIC_IMAGES, 'aura-one-desktop.webp'), 'image/webp');
  const cloudNinePath = fs.existsSync(path.join(PUBLIC_IMAGES, 'cloud-nine-hero.webp'))
    ? path.join(PUBLIC_IMAGES, 'cloud-nine-hero.webp')
    : path.join(PUBLIC_IMAGES, 'cloud-nine-hero.png');
  const cloudNineMime = cloudNinePath.endsWith('.webp') ? 'image/webp' : 'image/png';
  const cloudNineUri = toDataUri(cloudNinePath, cloudNineMime);

  const instrumentRegularUri = toDataUri(
    path.join(
      NODE_MODULES,
      '@fontsource',
      'instrument-serif',
      'files',
      'instrument-serif-latin-400-normal.woff2',
    ),
    'font/woff2',
  );
  const instrumentItalicUri = toDataUri(
    path.join(
      NODE_MODULES,
      '@fontsource',
      'instrument-serif',
      'files',
      'instrument-serif-latin-400-italic.woff2',
    ),
    'font/woff2',
  );
  const geistUri = toDataUri(
    path.join(NODE_MODULES, '@fontsource-variable', 'geist', 'files', 'geist-latin-wght-normal.woff2'),
    'font/woff2',
  );
  const geistMonoUri = toDataUri(
    path.join(
      NODE_MODULES,
      '@fontsource-variable',
      'geist-mono',
      'files',
      'geist-mono-latin-wght-normal.woff2',
    ),
    'font/woff2',
  );

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  @font-face {
    font-family: 'Instrument Serif';
    font-style: normal;
    font-weight: 400;
    src: url('${instrumentRegularUri}') format('woff2');
  }
  @font-face {
    font-family: 'Instrument Serif';
    font-style: italic;
    font-weight: 400;
    src: url('${instrumentItalicUri}') format('woff2');
  }
  @font-face {
    font-family: 'Geist Variable';
    font-style: normal;
    font-weight: 100 900;
    src: url('${geistUri}') format('woff2');
  }
  @font-face {
    font-family: 'Geist Mono Variable';
    font-style: normal;
    font-weight: 100 900;
    src: url('${geistMonoUri}') format('woff2');
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #FAF9F6;
    color: #141210;
    font-family: 'Geist Variable', system-ui, -apple-system, sans-serif;
    overflow: hidden;
    position: relative;
  }
  .grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle at 86% 12%, rgba(217, 93, 0, 0.08), transparent 44%),
      radial-gradient(circle at 12% 92%, rgba(217, 93, 0, 0.05), transparent 42%);
  }
  .wrap {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding: 54px 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 44px;
  }
  .left {
    width: 510px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 100%;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .mark {
    width: 36px;
    height: 36px;
    border-radius: 9px;
    background: #141210;
    color: #FAF9F6;
    display: flex;
    align-items: center;
    justify-content: center;
    font-family: 'Instrument Serif', Georgia, serif;
    font-style: italic;
    font-size: 24px;
    line-height: 1;
  }
  .brand-name {
    font-size: 18px;
    font-weight: 600;
    letter-spacing: -0.02em;
    color: #141210;
  }
  .brand-role {
    font-family: 'Geist Mono Variable', ui-monospace, monospace;
    font-size: 11px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #655E55;
    margin-left: 4px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 13px;
    border-radius: 999px;
    border: 1px solid rgba(20, 18, 16, 0.12);
    background: #FFFFFF;
    font-family: 'Geist Mono Variable', ui-monospace, monospace;
    font-size: 11.5px;
    letter-spacing: 0.07em;
    text-transform: uppercase;
    color: #4A453E;
    margin-bottom: 20px;
    width: fit-content;
  }
  .dot {
    width: 7px;
    height: 7px;
    border-radius: 999px;
    background: #1B7A46;
  }
  h1 {
    font-family: 'Instrument Serif', Georgia, serif;
    font-weight: 400;
    font-size: 68px;
    line-height: 0.99;
    letter-spacing: -0.025em;
    color: #141210;
  }
  h1 em {
    font-style: italic;
    color: #A84400;
  }
  .sub {
    margin-top: 18px;
    font-size: 16px;
    line-height: 1.55;
    color: #4A453E;
  }
  .footer {
    border-top: 1px solid rgba(20, 18, 16, 0.12);
    padding-top: 16px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: 'Geist Mono Variable', ui-monospace, monospace;
    font-size: 12.5px;
    color: #655E55;
  }
  .right {
    position: relative;
    width: 520px;
    height: 468px;
  }
  .browser-aura {
    position: absolute;
    top: 8px;
    right: 0;
    width: 468px;
    border-radius: 16px;
    border: 1px solid rgba(20, 18, 16, 0.2);
    background: #0B0B0A;
    overflow: hidden;
    box-shadow: 0 28px 54px -20px rgba(20, 18, 16, 0.28);
  }
  .bar-dark {
    height: 28px;
    background: #141312;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 12px;
    font-family: 'Geist Mono Variable', ui-monospace, monospace;
    font-size: 10.5px;
    color: rgba(255, 255, 255, 0.65);
  }
  .dots { display: flex; gap: 5px; }
  .dots-dark span { width: 6.5px; height: 6.5px; border-radius: 999px; background: rgba(255, 255, 255, 0.24); }
  .browser-aura img {
    display: block;
    width: 468px;
    height: 292px;
    object-fit: cover;
    object-position: center;
  }
  .browser-cloud {
    position: absolute;
    left: 0;
    bottom: 8px;
    width: 312px;
    border-radius: 14px;
    border: 1px solid rgba(20, 18, 16, 0.18);
    background: #FFFFFF;
    overflow: hidden;
    box-shadow: 0 26px 48px -16px rgba(20, 18, 16, 0.34);
  }
  .bar-light {
    height: 24px;
    background: #F2EFE9;
    border-bottom: 1px solid rgba(20, 18, 16, 0.08);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 10px;
    font-family: 'Geist Mono Variable', ui-monospace, monospace;
    font-size: 9.5px;
    color: #655E55;
  }
  .dots-light span { width: 5.5px; height: 5.5px; border-radius: 999px; background: rgba(20, 18, 16, 0.22); }
  .browser-cloud img {
    display: block;
    width: 312px;
    height: 195px;
    object-fit: cover;
    object-position: top;
  }
</style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="wrap">
    <div class="left">
      <div class="brand">
        <div class="mark">J</div>
        <span class="brand-name">Joshua Romero Silvestre</span>
      </div>
      <div>
        <div class="pill"><span class="dot"></span>4th-Year BSIT · Open for 600-Hr OJT</div>
        <h1>I build fast, <em>interactive</em> web apps &amp; interfaces.</h1>
        <p class="sub">React · TypeScript · Tailwind CSS · Three.js · Android</p>
      </div>
      <div class="footer">
        <span>DHVSU · Pampanga, PH</span>
        <span>joshua-silvestre.vercel.app</span>
      </div>
    </div>
    <div class="right">
      <div class="browser-aura">
        <div class="bar-dark">
          <div class="dots dots-dark"><span></span><span></span><span></span></div>
          <span>product-configurator-joshuwa1.vercel.app</span>
          <span style="width:20px"></span>
        </div>
        <img src="${auraOneUri}" alt="" />
      </div>
      <div class="browser-cloud">
        <div class="bar-light">
          <div class="dots dots-light"><span></span><span></span><span></span></div>
          <span>cloud-nine-milk-tea.vercel.app</span>
          <span style="width:16px"></span>
        </div>
        <img src="${cloudNineUri}" alt="" />
      </div>
    </div>
  </div>
</body>
</html>`;

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const outPath = path.join(PUBLIC_IMAGES, 'og.jpg');
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
    console.log('Generated OG image:', outPath);
  } finally {
    await browser.close();
  }
}

run();
