// Capture les aperçus vidéo des vraies réalisations depuis leurs sites en ligne.
// Usage : node scripts/capture-real-previews.mjs [slug...]
// Slugs : bluestone | ahoenouye (sites à défilement vertical).
// Design et Koncepts (fullpage horizontal) est traité par le script dédié
// scripts/capture-dk-preview.mjs (enregistrement vidéo du parcours de slides).
import { chromium } from "@playwright/test";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "public", "previews");
const FRAME_WORK = path.join(ROOT, ".real-preview-frames");
const FFMPEG = process.env.FFMPEG_PATH || "ffmpeg";
const CHROME = process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const FPS = 24;
const VIEW = { width: 1440, height: 720 };

fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(FRAME_WORK, { recursive: true });

const SITES = {
  bluestone: {
    url: "https://bluestonecorp.ca/",
    scrollSeconds: 6.4,
    topHold: 0.65,
    bottomHold: 1.05,
    async prepare(page) {
      // Refuser les cookies non essentiels (bannière CookieAdmin).
      const reject = page.getByRole("button", { name: /Reject All/i });
      if (await reject.count()) {
        await reject.first().click();
        await page.waitForTimeout(500);
      }
    },
  },
  ahoenouye: {
    url: "https://ahoenouye.com/",
    scrollSeconds: 6.4,
    topHold: 0.65,
    bottomHold: 1.05,
    async prepare(page) {
      // Fermer la promotion d'accueil.
      for (let i = 0; i < 2; i += 1) {
        const close = page.getByRole("button", { name: /Fermer/i });
        if (await close.count()) {
          await close.first().click();
          await page.waitForTimeout(450);
        }
      }
    },
  },
};

const wanted = process.argv.slice(2).filter((slug) => SITES[slug]);
const slugs = wanted.length ? wanted : Object.keys(SITES);

const browser = await chromium.launch({
  executablePath: CHROME,
  headless: true,
  args: ["--force-device-scale-factor=1", "--hide-scrollbars", "--font-render-hinting=none"],
});

for (const slug of slugs) {
  const site = SITES[slug];
  const context = await browser.newContext({
    viewport: VIEW,
    deviceScaleFactor: 1,
    locale: "fr-FR",
  });
  const page = await context.newPage();
  console.log(`\n[${slug}] chargement ${site.url}`);
  await page.goto(site.url, { waitUntil: "domcontentloaded", timeout: 90000 });
  await page.waitForTimeout(3200);
  await site.prepare(page);
  await page.evaluate(() => document.fonts?.ready?.catch?.(() => {}));
  await page.waitForTimeout(700);

  // Pré-parcours pour charger les images et déclencher les révélations.
  await page.evaluate(async () => {
    const step = 650;
    for (let y = 0; y <= document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 90));
    }
    window.scrollTo(0, 0);
    await new Promise((resolve) => setTimeout(resolve, 350));
  });
  await site.prepare(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(900);
  const maxScroll = await page.evaluate(() =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
  );
  console.log(`[${slug}] hauteur ${await page.evaluate(() => document.documentElement.scrollHeight)} px — défilement ${maxScroll} px`);

  const posterPath = path.join(OUT, `${slug}-poster.jpg`);
  await page.screenshot({ path: posterPath, type: "jpeg", quality: 86 });

  const framesDir = path.join(FRAME_WORK, slug);
  fs.rmSync(framesDir, { recursive: true, force: true });
  fs.mkdirSync(framesDir, { recursive: true });
  let frame = 0;
  const snap = async () => {
    const name = `frame-${String(frame++).padStart(5, "0")}.jpg`;
    await page.screenshot({ path: path.join(framesDir, name), type: "jpeg", quality: 90 });
  };
  const topFrames = Math.round(site.topHold * FPS);
  const scrollFrames = Math.round(site.scrollSeconds * FPS);
  const bottomFrames = Math.round(site.bottomHold * FPS);
  for (let i = 0; i < topFrames; i += 1) await snap();
  for (let i = 0; i < scrollFrames; i += 1) {
    const p = i / (scrollFrames - 1);
    const eased = -(Math.cos(Math.PI * p) - 1) / 2;
    const y = Math.round(maxScroll * eased);
    await page.evaluate((value) => window.scrollTo(0, value), y);
    await snap();
  }
  await page.evaluate((value) => window.scrollTo(0, value), maxScroll);
  for (let i = 0; i < bottomFrames; i += 1) await snap();

  const mp4 = path.join(OUT, `${slug}.mp4`);
  execFileSync(
    FFMPEG,
    [
      "-y", "-hide_banner", "-loglevel", "error",
      "-framerate", String(FPS), "-i", path.join(framesDir, "frame-%05d.jpg"),
      "-c:v", "libx264", "-preset", "slow", "-crf", "26", "-pix_fmt", "yuv420p",
      "-profile:v", "high", "-movflags", "+faststart", "-an", mp4,
    ],
    { stdio: "inherit" },
  );
  const kb = Math.round(fs.statSync(mp4).size / 1024);
  console.log(`[${slug}] OK — ${frame} images (${(frame / FPS).toFixed(1)} s) → ${path.relative(ROOT, mp4)} (${kb} Ko) · poster ${Math.round(fs.statSync(posterPath).size / 1024)} Ko`);
  fs.rmSync(framesDir, { recursive: true, force: true });
  await context.close();
}

await browser.close();
fs.rmSync(FRAME_WORK, { recursive: true, force: true });
