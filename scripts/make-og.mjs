import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC_IMAGES = path.join(ROOT, 'public', 'images');

function toDataUri(filePath, mime) {
  const buf = fs.readFileSync(filePath);
  return `data:${mime};base64,${buf.toString('base64')}`;
}

async function run() {
  const cloudNinePath = fs.existsSync(path.join(PUBLIC_IMAGES, 'cloud-nine-hero.png'))
    ? path.join(PUBLIC_IMAGES, 'cloud-nine-hero.png')
    : path.join(PUBLIC_IMAGES, 'cloud-nine-hero.webp');
  const cloudNineMime = cloudNinePath.endsWith('.webp') ? 'image/webp' : 'image/png';
  const cloudNineUri = toDataUri(cloudNinePath, cloudNineMime);
  const agrisenseUri = toDataUri(path.join(PUBLIC_IMAGES, 'agrisense-app.jpg'), 'image/jpeg');

  const html = `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    width: 1200px;
    height: 630px;
    background: #FAF9F6;
    color: #141210;
    font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
    overflow: hidden;
    position: relative;
  }
  .grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      radial-gradient(circle at 86% 12%, rgba(217, 93, 0, 0.08), transparent 42%),
      radial-gradient(circle at 12% 92%, rgba(217, 93, 0, 0.05), transparent 40%);
  }
  .wrap {
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
    padding: 58px 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 44px;
  }
  .left {
    width: 520px;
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
    font-family: Georgia, serif;
    font-style: italic;
    font-size: 21px;
  }
  .brand-name { font-size: 18px; font-weight: 600; letter-spacing: -0.015em; }
  .brand-role {
    font-family: Consolas, ui-monospace, monospace;
    font-size: 12px;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #655E55;
    margin-left: 6px;
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 13px;
    border-radius: 999px;
    border: 1px solid rgba(20, 18, 16, 0.12);
    background: #FFFFFF;
    font-family: Consolas, ui-monospace, monospace;
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #4A453E;
    margin-bottom: 22px;
    width: fit-content;
  }
  .dot { width: 7px; height: 7px; border-radius: 999px; background: #1B7A46; }
  h1 {
    font-family: Georgia, 'Times New Roman', serif;
    font-weight: 400;
    font-size: 62px;
    line-height: 1.04;
    letter-spacing: -0.025em;
    color: #141210;
  }
  h1 em { font-style: italic; color: #A84400; }
  .footer {
    border-top: 1px solid rgba(20, 18, 16, 0.12);
    padding-top: 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-family: Consolas, ui-monospace, monospace;
    font-size: 13px;
    color: #655E55;
  }
  .right {
    position: relative;
    width: 500px;
    height: 430px;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
  .browser {
    width: 452px;
    border-radius: 18px;
    border: 1px solid rgba(20, 18, 16, 0.14);
    background: #FFFFFF;
    overflow: hidden;
    box-shadow: 0 28px 54px -20px rgba(20, 18, 16, 0.2);
  }
  .bar {
    height: 30px;
    background: #F2EFE9;
    border-bottom: 1px solid rgba(20, 18, 16, 0.08);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 14px;
    font-family: Consolas, ui-monospace, monospace;
    font-size: 11px;
    color: #655E55;
  }
  .dots { display: flex; gap: 5px; }
  .dots span { width: 7px; height: 7px; border-radius: 999px; background: rgba(20, 18, 16, 0.2); }
  .browser img {
    display: block;
    width: 452px;
    height: 282px;
    object-fit: cover;
    object-position: top;
  }
  .phone {
    position: absolute;
    left: 0;
    bottom: 6px;
    width: 132px;
    border-radius: 24px;
    border: 5px solid #1C1A17;
    background: #1C1A17;
    overflow: hidden;
    box-shadow: 0 24px 44px -14px rgba(20, 18, 16, 0.35);
  }
  .phone img {
    display: block;
    width: 100%;
    height: 266px;
    object-fit: cover;
    object-position: top;
    border-radius: 18px;
  }
</style>
</head>
<body>
  <div class="grid-bg"></div>
  <div class="wrap">
    <div class="left">
      <div class="brand">
        <div class="mark">J</div>
        <span class="brand-name">Joshua</span>
        <span class="brand-role">Web Developer</span>
      </div>
      <div>
        <div class="pill"><span class="dot"></span>4th-Year IT Student · Open for OJT</div>
        <h1>I build fast websites and apps that work <em>offline</em>.</h1>
      </div>
      <div class="footer">
        <span>DHVSU · Candaba, Pampanga</span>
        <span>portfolio-delta-blond-95.vercel.app</span>
      </div>
    </div>
    <div class="right">
      <div class="browser">
        <div class="bar">
          <div class="dots"><span></span><span></span><span></span></div>
          <span>cloud-nine-milk-tea.vercel.app</span>
          <span style="width:24px"></span>
        </div>
        <img src="${cloudNineUri}" alt="" />
      </div>
      <div class="phone">
        <img src="${agrisenseUri}" alt="" />
      </div>
    </div>
  </div>
</body>
</html>`;

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
    await page.setContent(html, { waitUntil: 'load' });
    const outPath = path.join(PUBLIC_IMAGES, 'og.jpg');
    await page.screenshot({ path: outPath, type: 'jpeg', quality: 90 });
    console.log('Generated OG image:', outPath);
  } finally {
    await browser.close();
  }
}

run();
