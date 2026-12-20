/* Génère les visuels techniques : image Open Graph (1200×630) et icône Apple (180×180). */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const fontDir = path.join(root, "src", "app", "fonts");
const b64 = (file) => fs.readFileSync(path.join(fontDir, file)).toString("base64");

const grotesk = b64("space-grotesk-latin.woff2");
const serif = b64("instrument-serif-latin-italic.woff2");
const mono = b64("jetbrains-mono-latin.woff2");

const logoSvg = `
<svg width="34" height="34" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M20 1.5c1.5 9.6 8.9 17 18.5 18.5C28.9 21.5 21.5 28.9 20 38.5 18.5 28.9 11.1 21.5 1.5 20 11.1 18.5 18.5 11.1 20 1.5Z" fill="#4D8DFF"/>
  <circle cx="20" cy="20" r="4.2" fill="#080B0A"/>
  <circle cx="33.2" cy="6.8" r="1.8" fill="#4D8DFF"/>
</svg>`;

const html = `<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8" />
<style>
  @font-face { font-family: "SG"; src: url(data:font/woff2;base64,${grotesk}) format("woff2"); font-weight: 300 700; font-style: normal; }
  @font-face { font-family: "IS"; src: url(data:font/woff2;base64,${serif}) format("woff2"); font-weight: 400; font-style: italic; }
  @font-face { font-family: "JB"; src: url(data:font/woff2;base64,${mono}) format("woff2"); font-weight: 100 800; font-style: normal; }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    position: relative;
    background: #080B0A;
    color: #F5F5F0;
    font-family: "SG", sans-serif;
  }
  .grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(to right, rgba(245,245,240,.06) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(245,245,240,.06) 1px, transparent 1px);
    background-size: 72px 72px;
    -webkit-mask-image: radial-gradient(90% 90% at 50% 40%, #000, rgba(0,0,0,.25) 70%, transparent);
    mask-image: radial-gradient(90% 90% at 50% 40%, #000, rgba(0,0,0,.25) 70%, transparent);
  }
  .glow {
    position: absolute; width: 760px; height: 760px; right: -190px; top: -250px; border-radius: 50%;
    background: radial-gradient(circle, rgba(77,141,255,.26), rgba(77,141,255,.07) 42%, transparent 68%);
    filter: blur(8px);
  }
  .glow-b {
    position: absolute; width: 520px; height: 520px; left: -220px; bottom: -300px; border-radius: 50%;
    background: radial-gradient(circle, rgba(77,141,255,.10), transparent 68%);
  }
  .frame {
    position: relative; z-index: 2; width: 100%; height: 100%;
    padding: 50px 58px 46px;
    display: flex; flex-direction: column;
  }
  .top { display: flex; align-items: center; justify-content: space-between; }
  .brand { display: flex; align-items: center; gap: 11px; }
  .brand .word { font-size: 22px; letter-spacing: -0.045em; line-height: 1; white-space: nowrap; }
  .brand b { font-weight: 700; }
  .brand i { font-style: normal; font-weight: 300; opacity: .84; margin-left: 4px; }
  .brand sup { font-size: 9px; color: #4D8DFF; margin-left: 2px; vertical-align: super; }
  .top-tag {
    font-family: "JB", monospace; font-size: 11px; letter-spacing: .13em; text-transform: uppercase;
    color: rgba(245,245,240,.62); display: flex; align-items: center; gap: 10px;
  }
  .dot { width: 7px; height: 7px; border-radius: 50%; background: #4D8DFF; box-shadow: 0 0 0 4px rgba(77,141,255,.14); }
  .main { display: flex; align-items: center; flex: 1; gap: 22px; }
  .copy { width: 690px; flex-shrink: 0; padding-top: 4px; }
  .eyebrow {
    display: inline-flex; align-items: center; gap: 12px;
    font-family: "JB", monospace; font-size: 12px; letter-spacing: .15em; text-transform: uppercase; color: #4D8DFF;
  }
  .eyebrow::before { content: ""; width: 30px; height: 1px; background: #4D8DFF; opacity: .65; }
  h1 {
    margin-top: 20px;
    font-size: 76px; font-weight: 500; line-height: .93; letter-spacing: -.058em;
  }
  h1 em { font-family: "IS", serif; font-style: italic; font-weight: 400; color: #4D8DFF; letter-spacing: -.025em; }
  h1 span { color: rgba(245,245,240,.42); }
  .sub {
    margin-top: 22px; max-width: 560px;
    font-size: 19px; line-height: 1.5; color: rgba(245,245,240,.68); letter-spacing: -.01em;
  }
  .tags { margin-top: 26px; display: flex; flex-wrap: wrap; gap: 8px; }
  .tag {
    padding: 8px 13px; border-radius: 99px; border: 1px solid rgba(245,245,240,.16);
    font-family: "JB", monospace; font-size: 10px; letter-spacing: .08em; text-transform: uppercase;
    color: rgba(245,245,240,.78); background: rgba(245,245,240,.035);
  }
  .tag.lime { background: #155eef; color: #ffffff; border-color: transparent; font-weight: 600; }
  .visual { position: relative; flex: 1; height: 100%; min-width: 0; }
  .orb {
    position: absolute; right: 14px; top: 44px; width: 320px; height: 320px; border-radius: 50%;
    background: radial-gradient(circle at 32% 27%, #e2edff 0%, #4d8dff 26%, #155eef 56%, #0b3cb8 83%, #07205a 100%);
    box-shadow: inset -34px -40px 64px rgba(8,11,10,.5), inset 16px 16px 40px rgba(255,255,255,.18), 0 42px 80px rgba(0,0,0,.55), 0 0 90px rgba(77,141,255,.17);
  }
  .orb::after {
    content: ""; position: absolute; left: 16%; top: 9%; width: 44%; height: 24%; border-radius: 50%;
    background: radial-gradient(ellipse, rgba(255,255,255,.62), transparent 72%); transform: rotate(-28deg); filter: blur(6px); opacity: .8;
  }
  .ring { position: absolute; right: -36px; top: 2px; width: 420px; height: 420px; }
  .sat {
    position: absolute; right: 18px; top: 92px; width: 34px; height: 34px; border-radius: 50%;
    background: radial-gradient(circle at 34% 30%, #fff, #d6ddd8 32%, #818c85 66%, #333b36 100%);
    box-shadow: 0 16px 28px rgba(0,0,0,.55);
  }
  .browser {
    position: absolute; left: -34px; top: 210px; width: 300px; border-radius: 16px; overflow: hidden;
    background: #E8E1D3; color: #122018; transform: rotate(-4deg);
    box-shadow: 0 34px 60px rgba(0,0,0,.55); border: 1px solid rgba(245,245,240,.25);
  }
  .browser-bar {
    height: 24px; background: #F3EEE4; border-bottom: 1px solid rgba(18,32,24,.09);
    display: flex; align-items: center; gap: 5px; padding: 0 10px;
  }
  .browser-bar i { width: 6px; height: 6px; border-radius: 50%; background: #C86B4A; display: block; }
  .browser-bar i:nth-child(2) { background: #C7BCA9; }
  .browser-bar i:nth-child(3) { background: #C7BCA9; }
  .browser-url { margin-inline: auto; background: rgba(18,32,24,.065); border-radius: 99px; font-family: "JB", monospace; font-size: 7px; padding: 4px 18px; color: rgba(18,32,24,.65); }
  .browser-body { padding: 14px 16px 15px; display: flex; gap: 12px; align-items: center; }
  .browser-copy { flex: 1; }
  .browser-kicker { font-family: "JB", monospace; font-size: 6px; letter-spacing: .12em; text-transform: uppercase; color: rgba(18,32,24,.6); }
  .browser-title { font-family: "IS", serif; font-size: 31px; line-height: .9; letter-spacing: -.02em; margin-top: 6px; }
  .browser-title em { color: #B55D3F; }
  .browser-btn { display: inline-block; margin-top: 10px; background: #122018; color: #F5F1E8; font-size: 7px; padding: 5px 9px; border-radius: 99px; }
  .browser-art { position: relative; width: 98px; height: 112px; border-radius: 8px; overflow: hidden; background: linear-gradient(160deg, #D9CFBC, #BBA689); flex-shrink: 0; }
  .browser-art::before { content: ""; position: absolute; left: 10px; top: 15px; width: 52px; height: 88px; border-radius: 99px 99px 0 0 / 50% 50% 0 0; background: #F1E9DA; }
  .browser-sun { position: absolute; right: -10px; top: 18px; width: 58px; height: 58px; border-radius: 50%; background: radial-gradient(circle at 35% 30%, #F0B48F, #C86B4A 55%, #9F4C32); }
  .browser-vase { position: absolute; left: 30px; bottom: 12px; width: 30px; height: 58px; border-radius: 46% 46% 36% 36% / 32% 32% 52% 52%; background: linear-gradient(100deg, #FAF4E8, #E6D6BE 40%, #A88A6C); box-shadow: 0 10px 16px rgba(18,32,24,.25); }
  .mini-dash {
    position: absolute; right: 0; bottom: 12px; width: 200px; padding: 12px 13px; border-radius: 14px;
    background: #0D1411; border: 1px solid rgba(220,229,223,.14); transform: rotate(2.5deg);
    box-shadow: 0 28px 50px rgba(0,0,0,.5);
  }
  .mini-dash-head { display: flex; justify-content: space-between; align-items: center; font-size: 8px; color: rgba(232,239,234,.6); }
  .mini-dash-head b { color: #4D8DFF; font-family: "JB", monospace; font-weight: 500; font-size: 7px; letter-spacing: .08em; }
  .mini-dash-kpi { margin-top: 8px; background: linear-gradient(140deg, #3b82ff 0%, #155eef 55%, #0b46d6 100%); color: #ffffff; border-radius: 8px; padding: 8px 9px; display: flex; justify-content: space-between; align-items: flex-end; }
  .mini-dash-kpi small { display: block; font-family: "JB", monospace; font-size: 5.5px; text-transform: uppercase; letter-spacing: .08em; opacity: .65; }
  .mini-dash-kpi b { display: block; font-size: 19px; font-weight: 500; letter-spacing: -.04em; margin-top: 2px; }
  .spark { width: 72px; height: 30px; }
  .mini-bars { display: flex; align-items: flex-end; gap: 4px; height: 34px; margin-top: 8px; }
  .mini-bars i { flex: 1; border-radius: 2px 2px 0 0; background: linear-gradient(180deg, #5b9bff, #155eef); display: block; }
  .mini-dash-row { display: flex; justify-content: space-between; margin-top: 7px; font-family: "JB", monospace; font-size: 5.5px; color: rgba(232,239,234,.5); letter-spacing: .06em; }
  .chips { display: flex; align-items: center; justify-content: space-between; padding-top: 15px; border-top: 1px solid rgba(245,245,240,.12); }
  .chips-left { display: flex; align-items: center; gap: 26px; font-size: 14px; color: rgba(245,245,240,.68); letter-spacing: -.01em; }
  .chips-left span { display: inline-flex; align-items: center; gap: 8px; }
  .check { width: 17px; height: 17px; border-radius: 50%; background: rgba(77,141,255,.15); color: #4D8DFF; display: inline-grid; place-items: center; font-size: 10px; font-weight: 700; }
  .chips-right { font-family: "JB", monospace; font-size: 10px; letter-spacing: .1em; text-transform: uppercase; color: rgba(245,245,240,.48); }
</style>
</head>
<body>
  <div class="grid"></div>
  <div class="glow"></div>
  <div class="glow-b"></div>
  <div class="frame">
    <div class="top">
      <div class="brand">${logoSvg}<div class="word"><b>CREATIVE</b><i>LAB</i><sup>®</sup></div></div>
      <div class="top-tag"><span class="dot"></span> Studio de création digitale</div>
    </div>

    <div class="main">
      <div class="copy">
        <div class="eyebrow">Web · Applications · Motion · Design</div>
        <h1>Vos <em>idées</em><br/>méritent plus<br/>qu&rsquo;une simple<br/><span>présence</span> digitale<span style="color:#4D8DFF">.</span></h1>
        <p class="sub">Nous concevons des sites web, des applications et des expériences visuelles qui transforment votre ambition en réalité.</p>
        <div class="tags">
          <span class="tag lime">Démarrer mon projet ↗</span>
          <span class="tag">Sites web</span>
          <span class="tag">Applications</span>
          <span class="tag">Motion design</span>
          <span class="tag">Identité visuelle</span>
        </div>
      </div>

      <div class="visual">
        <svg class="ring" viewBox="0 0 420 420" fill="none">
          <defs>
            <path id="circlePath" d="M210,210 m-190,0 a190,190 0 1,1 380,0 a190,190 0 1,1 -380,0"/>
          </defs>
          <circle cx="210" cy="210" r="190" stroke="rgba(77,141,255,.22)" stroke-width="1"/>
          <circle cx="210" cy="210" r="154" stroke="rgba(245,245,240,.12)" stroke-width="1" stroke-dasharray="3 8"/>
          <text font-family="JB" font-size="10" letter-spacing="3.1" fill="rgba(245,245,240,.55)">
            <textPath href="#circlePath">STRATÉGIE · DESIGN · DÉVELOPPEMENT · MOTION · STRATÉGIE · DESIGN · DÉVELOPPEMENT · MOTION ·</textPath>
          </text>
        </svg>
        <div class="orb"></div>
        <div class="sat"></div>

        <div class="browser">
          <div class="browser-bar"><i></i><i></i><i></i><div class="browser-url">maison-elea.com</div></div>
          <div class="browser-body">
            <div class="browser-copy">
              <div class="browser-kicker">Collection — Automne 2026</div>
              <div class="browser-title">Des objets<br/>qui ont<br/><em>une âme.</em></div>
              <div class="browser-btn">Découvrir la collection ↗</div>
            </div>
            <div class="browser-art">
              <div class="browser-sun"></div>
              <div class="browser-vase"></div>
            </div>
          </div>
        </div>

        <div class="mini-dash">
          <div class="mini-dash-head"><b>PILOT — CONCEPT SAAS</b><span>Vue d'ensemble</span></div>
          <div class="mini-dash-kpi">
            <div><small>Revenus récurrents</small><b>48 320 €</b></div>
            <svg class="spark" viewBox="0 0 72 30" fill="none"><path d="M1 25C10 23 13 18 21 19C29 21 32 10 41 13C50 16 54 6 62 8C67 9 70 3 72 2" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/></svg>
          </div>
          <div class="mini-bars">
            <i style="height:38%"></i><i style="height:56%"></i><i style="height:46%"></i><i style="height:72%"></i><i style="height:60%"></i><i style="height:84%"></i><i style="height:68%"></i><i style="height:96%"></i><i style="height:78%"></i><i style="height:88%"></i>
          </div>
          <div class="mini-dash-row"><span>JAN</span><span>FÉV</span><span>MAR</span><span>AVR</span><span>MAI</span><span>JUIN</span><span>JUIL</span></div>
        </div>
      </div>
    </div>

    <div class="chips">
      <div class="chips-left">
        <span><i class="check">✓</i> Design sur mesure</span>
        <span><i class="check">✓</i> Développement maîtrisé</span>
        <span><i class="check">✓</i> Accompagnement de A à Z</span>
      </div>
      <div class="chips-right">De l'idée au lancement</div>
    </div>
  </div>
</body>
</html>`;

const browser = await chromium.launch({
  executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  headless: true,
});
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(300);
fs.mkdirSync(path.join(root, "public"), { recursive: true });
await page.screenshot({ path: path.join(root, "public", "og-image.png"), caret: "initial" });
console.log("Saved public/og-image.png");

// Icône Apple 180×180
const apple = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
await apple.setContent(
  `<html><body style="margin:0;background:#080B0A;display:grid;place-items:center;width:180px;height:180px">
    <svg width="180" height="180" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
      <rect width="64" height="64" fill="#080B0A"/>
      <path d="M32 6c1.9 13.4 12.1 23.6 25.5 25.5C44.1 33.4 33.9 43.6 32 57 30.1 43.6 19.9 33.4 6.5 31.5 19.9 29.6 30.1 19.4 32 6Z" fill="#155EEF"/>
      <circle cx="32" cy="31.5" r="6" fill="#080B0A"/>
      <circle cx="52.5" cy="10.5" r="2.6" fill="#155EEF"/>
    </svg>
  </body></html>`,
  { waitUntil: "load" },
);
await apple.screenshot({ path: path.join(root, "src", "app", "apple-icon.png"), caret: "initial" });
console.log("Saved src/app/apple-icon.png");

await browser.close();
