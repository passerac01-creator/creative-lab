// Génère les mini-sites vitrines (aperçus des réalisations) puis enregistre
// une capture vidéo du défilement du haut jusqu'au footer, avec poster.
// Usage : node scripts/make-preview-videos.mjs [slug ...]
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { chromium } from "@playwright/test";

const ROOT = process.cwd();
const FFMPEG = process.env.FFMPEG_PATH || "ffmpeg";
const CHROME = process.env.CHROME_PATH || "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const SITE_WORK = path.join(ROOT, ".preview-sites");
const FRAME_WORK = path.join(ROOT, ".preview-frames");
const OUT = path.join(ROOT, "public", "previews");
fs.mkdirSync(SITE_WORK, { recursive: true });
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(FRAME_WORK, { recursive: true });

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".png": "image/png", ".webp": "image/webp", ".svg": "image/svg+xml",
  ".woff2": "font/woff2", ".mp4": "video/mp4", ".json": "application/json",
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      try {
        const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
        const target = path.resolve(ROOT, `.${urlPath}`);
        if (!target.startsWith(ROOT)) { res.writeHead(403); res.end(); return; }
        if (!fs.existsSync(target) || fs.statSync(target).isDirectory()) { res.writeHead(404); res.end("not found"); return; }
        res.writeHead(200, { "Content-Type": MIME[path.extname(target).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-store" });
        fs.createReadStream(target).pipe(res);
      } catch { res.writeHead(500); res.end("error"); }
    });
    server.listen(0, "127.0.0.1", () => resolve(server));
  });
}

const BASE_CSS = `
@font-face{font-family:'Space Grotesk';src:url('/src/app/fonts/space-grotesk-latin.woff2') format('woff2');font-weight:300 700;font-display:swap}
@font-face{font-family:'Instrument Serif';src:url('/src/app/fonts/instrument-serif-latin-regular.woff2') format('woff2');font-style:normal;font-weight:400;font-display:swap}
@font-face{font-family:'Instrument Serif';src:url('/src/app/fonts/instrument-serif-latin-italic.woff2') format('woff2');font-style:italic;font-weight:400;font-display:swap}
@font-face{font-family:'JetBrains Mono';src:url('/src/app/fonts/jetbrains-mono-latin.woff2') format('woff2');font-weight:400 600;font-display:swap}
*{box-sizing:border-box;margin:0;padding:0}
html{scrollbar-width:none;overflow-x:hidden}
::-webkit-scrollbar{display:none}
body{font-family:'Space Grotesk',Arial,sans-serif;background:var(--bg);color:var(--ink);overflow-x:hidden;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
img{display:block;max-width:100%}
a{color:inherit;text-decoration:none}
.wrap{width:min(1240px,calc(100% - 96px));margin-inline:auto}
.nav{position:absolute;top:0;left:0;right:0;z-index:20;color:var(--nav-ink,#fff)}
.nav__inner{display:flex;align-items:center;justify-content:space-between;padding:26px 0;gap:28px}
.brand{display:inline-flex;align-items:center;gap:10px;font-size:19px;font-weight:600;letter-spacing:.04em;white-space:nowrap}
.brand i{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--brand-dot,var(--accent))}
.brand--display{font-family:'Instrument Serif',Georgia,serif;font-size:25px;font-weight:400;letter-spacing:.02em}
.nav__links{display:flex;gap:34px;font-size:13px;font-weight:500;color:color-mix(in srgb,var(--nav-ink,#fff) 82%,transparent)}
.nav__cta{border:1px solid color-mix(in srgb,var(--nav-ink,#fff) 45%,transparent);border-radius:999px;padding:11px 20px;font-size:12.5px;font-weight:600;white-space:nowrap}
.hero{position:relative;min-height:720px;height:100vh;display:flex;align-items:flex-end;overflow:hidden;color:#fff}
.hero__img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:var(--hero-pos,center)}
.hero__scrim{position:absolute;inset:0;background:var(--hero-scrim,linear-gradient(to top,rgba(5,8,10,.88) 0%,rgba(5,8,10,.42) 42%,rgba(5,8,10,.12) 100%))}
.hero__inner{position:relative;z-index:2;width:min(1240px,calc(100% - 96px));margin-inline:auto;padding-bottom:92px}
.kicker{font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;display:inline-flex;align-items:center;gap:12px}
.kicker:before{content:"";width:34px;height:1px;background:currentColor;opacity:.6}
.display{font-size:clamp(58px,6.6vw,98px);font-weight:500;line-height:.92;letter-spacing:-.06em;margin-top:22px;text-wrap:balance}
.display em{font-family:'Instrument Serif',Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.02em}
.display--serif{font-family:'Instrument Serif',Georgia,serif;font-weight:400;letter-spacing:-.025em;line-height:.94}
.lede{margin-top:22px;max-width:540px;font-size:17px;line-height:1.65;color:rgba(255,255,255,.78)}
.hero__actions{display:flex;align-items:center;gap:16px;margin-top:30px;flex-wrap:wrap}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:12px;border-radius:999px;padding:16px 25px;font-size:14px;font-weight:600;line-height:1;border:0;cursor:pointer;white-space:nowrap}
.btn span{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,.18);font-size:13px}
.btn--light{background:#fff;color:#111}
.btn--light span{background:rgba(0,0,0,.08)}
.btn--blue{background:var(--accent);color:#fff;box-shadow:0 16px 38px color-mix(in srgb,var(--accent) 38%,transparent)}
.btn--blue span{background:rgba(255,255,255,.2)}
.btn--dark{background:var(--ink);color:var(--bg)}
.btn--dark span{background:rgba(255,255,255,.16);color:var(--bg)}
.btn--cream{background:var(--cream);color:var(--ink)}
.btn--cream span{background:rgba(0,0,0,.08)}
.btn--forest{background:var(--forest);color:#fff}
.btn--forest span{background:rgba(255,255,255,.16)}
.btn--amber{background:var(--amber);color:#1a1509}
.btn--amber span{background:rgba(0,0,0,.12)}
.ghost{display:inline-flex;align-items:center;gap:10px;font-size:14px;font-weight:500;color:rgba(255,255,255,.86);padding:12px 4px;border-bottom:1px solid rgba(255,255,255,.32)}
.section{padding:112px 0}
.eyebrow{font-family:'JetBrains Mono',monospace;font-size:11px;font-weight:500;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);display:inline-flex;align-items:center;gap:12px}
.eyebrow:before{content:"";width:28px;height:1px;background:currentColor;opacity:.55}
.h2{font-size:clamp(38px,4.3vw,62px);font-weight:500;line-height:1;letter-spacing:-.05em;margin-top:20px}
.h2 em{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-style:italic;letter-spacing:-.015em}
.h2--serif{font-family:'Instrument Serif',Georgia,serif;font-weight:400;letter-spacing:-.025em}
.body-copy{font-size:16px;line-height:1.75;color:var(--muted)}
.split{display:grid;grid-template-columns:1.05fr .95fr;gap:80px;align-items:start}
.split__copy{padding-top:8px}
.split__copy p+p{margin-top:18px}
.section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:24px;margin-bottom:44px}
.text-link{font-size:14px;font-weight:600;color:var(--accent);white-space:nowrap}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:20px}
.card{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:26px}
.card b.num{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.12em;color:var(--accent)}
.card h3{margin-top:18px;font-size:21px;font-weight:500;letter-spacing:-.03em}
.card p{margin-top:10px;font-size:14px;line-height:1.65;color:var(--muted)}
.site-footer{background:var(--footer-bg);color:var(--footer-ink);padding:74px 0 28px}
.foot-top{display:flex;align-items:flex-end;justify-content:space-between;gap:32px;padding-bottom:40px;border-bottom:1px solid color-mix(in srgb,var(--footer-ink) 18%,transparent)}
.foot-brand{font-size:clamp(34px,3.8vw,54px);font-weight:500;letter-spacing:-.045em;line-height:1}
.foot-brand em{font-family:'Instrument Serif',Georgia,serif;font-style:italic;font-weight:400}
.foot-top p{max-width:340px;font-size:14px;line-height:1.65;color:color-mix(in srgb,var(--footer-ink) 68%,transparent)}
.foot-grid{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:40px;padding:42px 0 50px}
.foot-grid h4{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:color-mix(in srgb,var(--footer-ink) 55%,transparent);margin-bottom:16px}
.foot-grid a,.foot-grid span{display:block;font-size:14px;line-height:2;color:color-mix(in srgb,var(--footer-ink) 86%,transparent)}
.foot-bottom{display:flex;justify-content:space-between;gap:24px;padding-top:24px;border-top:1px solid color-mix(in srgb,var(--footer-ink) 15%,transparent);font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.1em;text-transform:uppercase;color:color-mix(in srgb,var(--footer-ink) 55%,transparent)}
`;

/* ───────────────────────── MAISON ÉLÉA ───────────────────────── */
function elea() {
  const css = `
:root{--bg:#F1EADF;--ink:#1C1A15;--muted:rgba(28,26,21,.65);--line:rgba(28,26,21,.13);--accent:#B85F40;--card:#FAF6EE;--cream:#FAF6EE;--forest:#14342B;--footer-bg:#14342B;--footer-ink:#F4EDE1;--nav-ink:#fff;--hero-pos:center 34%;--hero-scrim:linear-gradient(90deg,rgba(24,17,10,.72) 0%,rgba(24,17,10,.44) 44%,rgba(24,17,10,.06) 100%),linear-gradient(to top,rgba(24,17,10,.55) 0%,transparent 42%)}
.ticker{border-bottom:1px solid var(--line);border-top:1px solid var(--line);background:#EAE1D3;overflow:hidden;white-space:nowrap;padding:17px 0}
.ticker div{display:inline-flex;gap:36px;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:rgba(28,26,21,.68)}
.ticker b{color:#B85F40;font-weight:400}
.values{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin-top:44px}
.values>div{border-top:1px solid var(--line);padding-top:18px}
.values b{font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.1em;color:#B85F40}
.values span{display:block;margin-top:12px;font-size:18px;font-weight:500;letter-spacing:-.02em}
.values p{margin-top:8px;font-size:13px;line-height:1.6;color:var(--muted)}
.pieces{background:#EAE0D2}
.grid-3{gap:24px}
.piece{background:var(--card);border-radius:24px;padding:14px 14px 22px;border:1px solid rgba(28,26,21,.07);box-shadow:0 22px 48px rgba(40,28,16,.07)}
.piece__visual{position:relative;height:278px;border-radius:16px;background:#F0E7D9;overflow:hidden}
.shape{position:absolute;display:block}
.shape--fauteuil{left:50%;top:52%;width:148px;height:138px;transform:translate(-50%,-50%);border-radius:46px 46px 24px 24px;background:linear-gradient(145deg,#D98B62,#B85F40 58%,#8f442d);box-shadow:inset 0 14px 20px rgba(255,255,255,.18),0 24px 28px rgba(80,40,20,.22)}
.shape--fauteuil:before,.shape--fauteuil:after{content:"";position:absolute;bottom:-26px;width:16px;height:36px;border-radius:4px;background:#6a4a36}
.shape--fauteuil:before{left:28px;transform:rotate(7deg)}.shape--fauteuil:after{right:28px;transform:rotate(-7deg)}
.shape--lampe{left:50%;top:50%;width:128px;height:128px;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle at 36% 30%,#FBF4E4,#E4D2B7 60%,#C5AD8C);box-shadow:0 26px 34px rgba(70,50,25,.2)}
.shape--lampe:after{content:"";position:absolute;left:50%;top:100%;width:5px;height:56px;transform:translateX(-50%);background:#14342B}
.shape--vase{left:50%;top:50%;width:92px;height:156px;transform:translate(-50%,-50%);border-radius:50% 50% 42% 42%/62% 62% 38% 38%;background:linear-gradient(105deg,#F4EBDD,#D9C8B2 55%,#AD957D);box-shadow:0 24px 28px rgba(60,45,25,.2)}
.shape--vase:before{content:"";position:absolute;left:50%;top:-18px;width:44px;height:26px;transform:translateX(-50%);border-radius:50% 50% 30% 30%;background:#E8D9C6}
.piece__meta{padding:18px 8px 0;display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:5px 12px}
.piece__meta h3{font-size:19px;font-weight:500;letter-spacing:-.025em}
.piece__meta p{font-size:12.5px;color:var(--muted);width:100%;order:3}
.piece__meta span{font-size:14px;font-weight:600;margin-left:auto}
.quote-band{background:#B85F40;color:#FBF3EA;padding:104px 0}
.quote-band .eyebrow{color:#FBE6D7}
.quote-band blockquote{font-family:'Instrument Serif',Georgia,serif;font-size:clamp(34px,4.2vw,58px);line-height:1.08;letter-spacing:-.015em;max-width:970px;margin-top:24px}
.quote-sign{margin-top:28px;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,247,238,.74)}
.showroom{display:grid;grid-template-columns:1.1fr .9fr;gap:70px;align-items:center}
.showroom__media{height:440px;border-radius:28px;overflow:hidden;background:#ddd}
.showroom__media img{width:100%;height:100%;object-fit:cover;object-position:76% 46%}
.showroom__copy p{margin-top:19px}
.showroom__copy .btn{margin-top:28px}
`;
  const body = `
<header class="nav"><div class="wrap nav__inner">
  <a class="brand brand--display" href="#">Maison Éléa<sup style="font-family:'JetBrains Mono';font-size:8px">®</sup></a>
  <nav class="nav__links"><a>Nouveautés</a><a>Mobilier</a><a>Objets</a><a>Journal</a></nav>
  <a class="nav__cta">Panier · 2</a>
</div></header>
<section class="hero">
  <img class="hero__img" src="/public/images/projects/maison-elea-hero.webp" alt="">
  <div class="hero__scrim"></div>
  <div class="hero__inner">
    <p class="kicker">Collection Automne 2026 — Petites séries</p>
    <h1 class="display display--serif">Des objets qui ont<br><em>une âme.</em></h1>
    <p class="lede">Mobilier et pièces façonnées à la main, pensés pour traverser le temps et habiter vos intérieurs avec justesse.</p>
    <div class="hero__actions"><a class="btn btn--cream">Découvrir la collection <span>→</span></a><a class="ghost">Explorer le mobilier</a></div>
  </div>
</section>
<div class="ticker"><div><span>Façonnage main</span><b>✦</b><span>Petites séries</span><b>✦</b><span>Matières nobles</span><b>✦</b><span>Éditions numérotées</span><b>✦</b><span>Livraison soignée</span><b>✦</b><span>Façonnage main</span><b>✦</b><span>Petites séries</span><b>✦</b><span>Matières nobles</span><b>✦</b><span>Éditions numérotées</span><b>✦</b></div></div>
<section class="section">
  <div class="wrap split">
    <div><p class="eyebrow">La maison</p><h2 class="h2">Le beau qui se vit,<br><em>pas seulement qui se regarde.</em></h2></div>
    <div class="split__copy">
      <p class="body-copy">Maison Éléa imagine et édite des pièces de mobilier et des objets façonnés en petites séries, entre savoir-faire artisanal et lignes résolument contemporaines.</p>
      <p class="body-copy">Chaque création naît dans l'atelier, autour de la matière : un bois que l'on choisit, une terre que l'on tourne, une texture que l'on caresse. Rien n'est standardisé, tout est pensé pour durer.</p>
      <div class="values">
        <div><b>01</b><span>Petites séries</span><p>Des éditions numérotées, façonnées en quantité juste.</p></div>
        <div><b>02</b><span>Matières nobles</span><p>Chêne massif, bouclé écru, terres et fibres naturelles.</p></div>
        <div><b>03</b><span>Geste visible</span><p>Le détail de la main, assumé dans chaque finition.</p></div>
      </div>
    </div>
  </div>
</section>
<section class="section pieces">
  <div class="wrap">
    <div class="section-head"><div><p class="eyebrow">Sélection</p><h2 class="h2 h2--serif">Les pièces de la saison</h2></div><a class="text-link">Voir toute la collection →</a></div>
    <div class="grid-3">
      <article class="piece"><div class="piece__visual"><span class="shape shape--fauteuil"></span></div><div class="piece__meta"><h3>Fauteuil Alba</h3><span>1 240 €</span><p>Bouclé écru · chêne massif</p></div></article>
      <article class="piece"><div class="piece__visual"><span class="shape shape--lampe"></span></div><div class="piece__meta"><h3>Lampe Sora</h3><span>480 €</span><p>Abat-jour lin · pied laiton</p></div></article>
      <article class="piece"><div class="piece__visual"><span class="shape shape--vase"></span></div><div class="piece__meta"><h3>Vase Ondo</h3><span>190 €</span><p>Grès émaillé · pièce unique</p></div></article>
    </div>
  </div>
</section>
<section class="quote-band">
  <div class="wrap"><p class="eyebrow">L'atelier</p><blockquote>« Chaque pièce est fabriquée en petite série, pour que le geste reste visible. »</blockquote><p class="quote-sign">Maison Éléa — Façonné en Afrique de l'Ouest</p></div>
</section>
<section class="section">
  <div class="wrap showroom">
    <div class="showroom__media"><img src="/public/images/projects/maison-elea-hero.webp" alt=""></div>
    <div class="showroom__copy"><p class="eyebrow">Showroom</p><h2 class="h2">Touchez la matière,<br><em>sentez le geste.</em></h2><p class="body-copy">Venez découvrir les collections dans notre showroom, sur rendez-vous. Un moment pour voir les matières de près et composer votre intérieur avec nos designers.</p><a class="btn btn--dark">Prendre rendez-vous <span>→</span></a></div>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top"><div class="foot-brand">Maison Éléa<sup style="font-size:11px">®</sup></div><p>Mobilier et objets façonnés à la main, en petites séries. Un univers pensé pour traverser le temps.</p></div>
    <div class="foot-grid"><div><h4>La maison</h4><a>Notre histoire</a><a>L'atelier</a><a>Nos matières</a><a>Journal</a></div><div><h4>Boutique</h4><a>Mobilier</a><a>Objets</a><a>Nouveautés</a><a>Cartes cadeaux</a></div><div><h4>Aide</h4><a>Livraison</a><a>Retours & garantie</a><a>Entretien des pièces</a><a>Nous écrire</a></div><div><h4>Showroom</h4><span>Sur rendez-vous</span><span>Du mardi au samedi</span><span>10 h — 18 h</span></div></div>
    <div class="foot-bottom"><span>© 2026 Maison Éléa — Concept de démonstration</span><span>Site imaginé par Creative Lab</span></div>
  </div>
</footer>`;
  return { css, body };
}

/* ───────────────────────── MAISON BAOBAB ───────────────────────── */
function baobab() {
  const css = `
:root{--bg:#F3ECE1;--ink:#14342B;--muted:rgba(20,52,43,.68);--line:rgba(20,52,43,.15);--accent:#B8653F;--card:#FAF5ED;--cream:#FBF5EA;--forest:#14342B;--footer-bg:#14342B;--footer-ink:#F4EDE0;--nav-ink:#fff;--hero-pos:64% 34%;--hero-scrim:linear-gradient(90deg,rgba(7,21,17,.86) 0%,rgba(7,21,17,.64) 36%,rgba(7,21,17,.12) 74%),linear-gradient(to top,rgba(7,21,17,.62) 0%,transparent 42%)}
.hero__inner{padding-bottom:150px}
.display{font-family:'Instrument Serif',Georgia,serif;font-size:clamp(64px,7vw,108px);font-weight:400;letter-spacing:-.022em;line-height:.92}
.lede{font-size:18px}
.booking{position:relative;z-index:12;margin-top:-46px}
.booking__inner{width:min(1092px,calc(100% - 96px));margin-inline:auto;background:#FBF7EF;border:1px solid rgba(20,52,43,.08);border-radius:18px;box-shadow:0 28px 55px rgba(40,26,15,.22);display:grid;grid-template-columns:1fr 1fr 1fr auto;align-items:center;overflow:hidden}
.booking__field{padding:18px 24px;border-right:1px solid rgba(20,52,43,.11)}
.booking__field small{display:block;font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.13em;text-transform:uppercase;color:rgba(20,52,43,.52);margin-bottom:6px}
.booking__field strong{font-size:15px;font-weight:500;color:#14342B}
.booking .btn{margin:12px 14px;padding:15px 21px;font-size:13px}
.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:46px}
.stats>div{border-top:1px solid var(--line);padding-top:18px}
.stats b{font-family:'Instrument Serif',Georgia,serif;font-size:46px;font-weight:400;line-height:1;color:#B8653F}
.stats span{display:block;margin-top:10px;font-size:13px;line-height:1.55;color:var(--muted)}
.rooms{background:#EAE0D1}
.rooms-grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.room{position:relative;height:350px;border-radius:24px;overflow:hidden;background:#8b5a3d;color:#fff}
.room img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.room:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(8,22,17,.85),rgba(8,22,17,.08) 62%)}
.room__copy{position:absolute;z-index:2;left:28px;right:28px;bottom:24px;display:flex;align-items:flex-end;justify-content:space-between;gap:20px}
.room__copy small{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:rgba(255,255,255,.72)}
.room__copy h3{font-family:'Instrument Serif',Georgia,serif;font-size:34px;font-weight:400;margin-top:7px;letter-spacing:-.01em}
.room__copy span{font-family:'JetBrains Mono',monospace;font-size:11px;white-space:nowrap;padding:9px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.4);background:rgba(10,24,18,.25);backdrop-filter:blur(6px)}
.experience{background:#B8653F;color:#FAF1E6;padding:96px 0}
.experience blockquote{font-family:'Instrument Serif',Georgia,serif;font-size:clamp(34px,4vw,56px);line-height:1.06;max-width:960px;margin-top:22px;letter-spacing:-.012em}
.experience .eyebrow{color:#FBE3D1}
.experience__row{display:grid;grid-template-columns:repeat(3,1fr);gap:28px;margin-top:52px}
.experience__row h4{font-size:18px;font-weight:500;letter-spacing:-.02em;margin-top:10px}
.experience__row p{font-size:14px;line-height:1.65;color:rgba(255,245,235,.76);margin-top:8px}
.experience__row b{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.12em;opacity:.7}
.experience__row>div{border-top:1px solid rgba(255,245,235,.28);padding-top:18px}
.split--baobab{grid-template-columns:.9fr 1.1fr;gap:76px}
`;
  const body = `
<header class="nav"><div class="wrap nav__inner">
  <a class="brand brand--display" href="#">Maison Baobab</a>
  <nav class="nav__links"><a>Séjours</a><a>Suites</a><a>Table</a><a>Expériences</a></nav>
  <a class="nav__cta">Réserver</a>
</div></header>
<section class="hero">
  <img class="hero__img" src="/public/images/projects/maison-baobab-hero.webp" alt="">
  <div class="hero__scrim"></div>
  <div class="hero__inner">
    <p class="kicker">Hôtel-boutique — Afrique de l'Ouest</p>
    <h1 class="display">L'Art de recevoir.</h1>
    <p class="lede">Une oasis intemporelle au cœur du Sahel, entre terre cuite, bois sculpté et jardins tropicaux.</p>
  </div>
</section>
<div class="booking"><div class="booking__inner">
  <div class="booking__field"><small>Arrivée</small><strong>14 novembre 2026</strong></div>
  <div class="booking__field"><small>Départ</small><strong>21 novembre 2026</strong></div>
  <div class="booking__field"><small>Voyageurs</small><strong>2 adultes</strong></div>
  <a class="btn btn--forest">Vérifier les disponibilités <span>→</span></a>
</div></div>
<section class="section">
  <div class="wrap split split--baobab">
    <div><p class="eyebrow">L'esprit du lieu</p><h2 class="h2 h2--serif">Ralentir,<br><em>enfin.</em></h2></div>
    <div class="split__copy">
      <p class="body-copy">Maison Baobab est un hôtel-boutique de dix-huit chambres et suites, niché entre jardins tropicaux et architecture de terre. Ici, le luxe se mesure au calme, à la lumière et au soin apporté à chaque détail.</p>
      <p class="body-copy">De la table locale aux expériences alentour, tout est pensé pour que le séjour se prolonge dans les souvenirs — et que la réservation coule de source.</p>
      <div class="stats">
        <div><b>18</b><span>chambres & suites, chacune ouverte sur le jardin</span></div>
        <div><b>1</b><span>table locale, inspirée des marchés et des saisons</span></div>
        <div><b>3</b><span>jardins, une piscine à débordement et un spa</span></div>
      </div>
    </div>
  </div>
</section>
<section class="section rooms">
  <div class="wrap">
    <div class="section-head"><div><p class="eyebrow">Dormir</p><h2 class="h2 h2--serif">Suites & pavillons</h2></div><a class="text-link" style="color:#B8653F">Toutes les chambres →</a></div>
    <div class="rooms-grid">
      <article class="room"><img src="/public/images/projects/maison-baobab-hero.webp" style="object-position:66% 30%" alt=""><div class="room__copy"><div><small>Suite — 48 m²</small><h3>Suite Baobab</h3></div><span>420 € / nuit</span></div></article>
      <article class="room"><img src="/public/images/projects/maison-baobab-hero.webp" style="object-position:14% 42%;transform:scale(1.25)" alt=""><div class="room__copy"><div><small>Pavillon — 64 m² & terrasse</small><h3>Pavillon Jardin</h3></div><span>380 € / nuit</span></div></article>
    </div>
  </div>
</section>
<section class="experience">
  <div class="wrap">
    <p class="eyebrow">Vivre le lieu</p>
    <blockquote>« Ici, le temps ralentit. Les murs gardent la fraîcheur du matin, et chaque repas raconte le pays. »</blockquote>
    <div class="experience__row">
      <div><b>01 — Table</b><h4>La table de Maison Baobab</h4><p>Une cuisine du marché, généreuse et solaire, servie sous les arcades ou au bord de la piscine.</p></div>
      <div><b>02 — Bien-être</b><h4>Jardins & spa</h4><p>Un parcours d'ombres, de bassins et de senteurs, pour se poser vraiment dès l'arrivée.</p></div>
      <div><b>03 — Alentour</b><h4>Expériences locales</h4><p>Ateliers, marchés et rencontres avec les artisans et producteurs qui font vivre la région.</p></div>
    </div>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top"><div class="foot-brand">Maison Baobab</div><p>L'art de recevoir, au rythme du Sahel. Un hôtel-boutique entre jardins, terre cuite et lumière.</p></div>
    <div class="foot-grid"><div><h4>L'hôtel</h4><a>Notre histoire</a><a>Suites & pavillons</a><a>Jardins & piscine</a><a>La table</a></div><div><h4>Explorer</h4><a>Expériences</a><a>Ateliers & marchés</a><a>Guide local</a><a>Offres de séjour</a></div><div><h4>Pratique</h4><a>Accès & transferts</a><a>Conditions de séjour</a><a>FAQ</a><a>Nous écrire</a></div><div><h4>Nous joindre</h4><span>Conciergerie disponible</span><span>7 j / 7 · 8 h — 21 h</span><span>Réserver un séjour</span></div></div>
    <div class="foot-bottom"><span>© 2026 Maison Baobab — Concept de démonstration</span><span>Site imaginé par Creative Lab</span></div>
  </div>
</footer>`;
  return { css, body };
}

/* ───────────────────────── ATELIER KORA ───────────────────────── */
function kora() {
  const products = [
    { img: "/public/previews/kora-piece-1.jpg", name: "Vase en terre cuite", desc: "Tourné main · 32 cm", price: "185 €" },
    { img: "/public/previews/kora-piece-2.jpg", name: "Panier tressé Kora", desc: "Raphia & coton · 44 cm", price: "145 €" },
    { img: "/public/previews/kora-piece-3.jpg", name: "Bol en argile chamottée", desc: "Émaillé · 24 cm", price: "68 €" },
    { img: "/public/previews/kora-piece-4.jpg", name: "Vase sculptural", desc: "Terre d'ocre · pièce unique", price: "210 €" },
  ];
  const css = `
:root{--bg:#F6F2E9;--ink:#1B2A4A;--muted:rgba(27,42,74,.67);--line:rgba(27,42,74,.14);--accent:#B65F42;--card:#FBF8F1;--cream:#FBF8F1;--forest:#1B2A4A;--footer-bg:#1B2A4A;--footer-ink:#F4EFE3;--nav-ink:#fff;--hero-pos:50% 30%;--hero-scrim:linear-gradient(90deg,rgba(8,16,32,.86) 0%,rgba(8,16,32,.58) 42%,rgba(8,16,32,.12) 76%),linear-gradient(to top,rgba(8,16,32,.58) 0%,transparent 40%)}
.display{font-family:'Instrument Serif',Georgia,serif;font-size:clamp(56px,6.1vw,92px);font-weight:400;letter-spacing:-.022em;line-height:.95}
.strip{background:#1B2A4A;color:#F4EFE3;padding:16px 0;white-space:nowrap;overflow:hidden}
.strip div{display:inline-flex;gap:36px;font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:.15em;text-transform:uppercase;color:rgba(244,239,227,.8)}
.strip b{color:#E29B7B;font-weight:400}
.pieces{background:#EFE8DA}
.grid-4{gap:20px}
.product{background:#FBF8F1;border-radius:20px;padding:12px 12px 20px;border:1px solid rgba(27,42,74,.07);box-shadow:0 20px 42px rgba(35,30,20,.07)}
.product__img{height:232px;border-radius:13px;overflow:hidden;background:#E9DFD0}
.product__img img{width:100%;height:100%;object-fit:cover}
.product h3{font-size:17px;font-weight:500;letter-spacing:-.025em;margin-top:16px;padding:0 6px}
.product p{font-size:12px;color:var(--muted);margin-top:5px;padding:0 6px}
.product .price{display:flex;align-items:center;justify-content:space-between;padding:14px 6px 0;margin-top:12px;border-top:1px solid var(--line);font-size:13.5px;font-weight:600}
.product .price span{font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:400;color:#B65F42}
.craft{background:#1B2A4A;color:#F4EFE3;padding:104px 0}
.craft .eyebrow{color:#E7B39B}
.craft-grid{display:grid;grid-template-columns:1.1fr .9fr;gap:80px;align-items:start}
.craft blockquote{font-family:'Instrument Serif',Georgia,serif;font-size:clamp(34px,4.1vw,56px);line-height:1.06;letter-spacing:-.012em;margin-top:22px}
.craft p.copy{font-size:15.5px;line-height:1.75;color:rgba(244,239,227,.68);margin-top:22px;max-width:470px}
.steps>div{border-top:1px solid rgba(244,239,227,.22);padding:21px 0;display:grid;grid-template-columns:44px 1fr;gap:16px}
.steps b{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.1em;color:#E7B39B;padding-top:3px}
.steps h4{font-size:19px;font-weight:500;letter-spacing:-.025em}
.steps p{font-size:13.5px;line-height:1.65;color:rgba(244,239,227,.65);margin-top:6px}
.split--kora{grid-template-columns:.95fr 1.05fr;gap:76px}
.bespoke{display:flex;align-items:center;justify-content:space-between;gap:40px;background:#EADCCB;border-radius:26px;padding:44px 48px;margin-top:70px}
.bespoke h3{font-family:'Instrument Serif',Georgia,serif;font-weight:400;font-size:38px;letter-spacing:-.015em;line-height:1.05}
.bespoke p{font-size:14px;line-height:1.65;color:var(--muted);margin-top:10px;max-width:520px}
`;
  const cards = products.map((p) => `<article class="product"><div class="product__img"><img src="${p.img}" alt=""></div><h3>${p.name}</h3><p>${p.desc}</p><div class="price">${p.price}<span>Ajouter +</span></div></article>`).join("");
  const body = `
<header class="nav"><div class="wrap nav__inner">
  <a class="brand brand--display" href="#">Atelier Kora</a>
  <nav class="nav__links"><a>Boutique</a><a>L'atelier</a><a>Sur-mesure</a><a>Journal</a></nav>
  <a class="nav__cta">Panier · 0</a>
</div></header>
<section class="hero">
  <img class="hero__img" src="/public/images/projects/atelier-kora-hero.webp" alt="">
  <div class="hero__scrim"></div>
  <div class="hero__inner">
    <p class="kicker">Céramiques · Vanneries · Bois — Afrique de l'Ouest</p>
    <h1 class="display">Façonné à la main,<br>pensé pour durer.</h1>
    <p class="lede">Des pièces uniques, tournées, tressées et sculptées dans notre atelier. Pour habiter votre quotidien avec plus de sens.</p>
    <div class="hero__actions"><a class="btn btn--cream">Découvrir la collection <span>→</span></a><a class="ghost">Découvrir l'atelier</a></div>
  </div>
</section>
<div class="strip"><div><span>Pièces uniques</span><b>✦</b><span>Tournées main</span><b>✦</b><span>Tressées main</span><b>✦</b><span>Livraison soignée</span><b>✦</b><span>Sur-mesure</span><b>✦</b><span>Pièces uniques</span><b>✦</b><span>Tournées main</span><b>✦</b><span>Tressées main</span><b>✦</b><span>Livraison soignée</span><b>✦</b></div></div>
<section class="section">
  <div class="wrap split split--kora">
    <div><p class="eyebrow">L'atelier</p><h2 class="h2 h2--serif">Le geste avant tout,<br><em>la matière comme point de départ.</em></h2></div>
    <div class="split__copy"><p class="body-copy">Atelier Kora façonne céramiques, vanneries et pièces en bois en petites séries. Chaque création est unique : elle porte la trace de la main qui l'a tournée, tressée ou sculptée.</p><p class="body-copy">Nous travaillons des matières naturelles, sourcées localement, et privilégions des formes simples et intemporelles — celles qui se transmettent.</p></div>
  </div>
</section>
<section class="section pieces" style="padding-top:0;background:#F6F2E9">
  <div class="wrap">
    <div class="section-head"><div><p class="eyebrow">Sélection du moment</p><h2 class="h2 h2--serif">Les pièces de l'atelier</h2></div><a class="text-link">Voir toute la boutique →</a></div>
    <div class="grid-4">${cards}</div>
    <div class="bespoke"><div><h3>Une pièce sur mesure ?</h3><p>Un format particulier, une commande pour un lieu, un cadeau singulier : racontez-nous votre projet, nous le façonnons avec vous.</p></div><a class="btn btn--dark">Parler d'un sur-mesure <span>→</span></a></div>
  </div>
</section>
<section class="craft">
  <div class="wrap craft-grid">
    <div><p class="eyebrow">Savoir-faire</p><blockquote>« Ce qui est fait à la main ne ressemble jamais tout à fait à autre chose. C'est ce qui rend chaque pièce vivante. »</blockquote><p class="copy">De la préparation de la terre à la dernière cuisson, tout se passe à l'atelier. Un rythme lent, exigeant, qui garantit des pièces solides et durables.</p></div>
    <div class="steps">
      <div><b>01</b><div><h4>Tourner & modeler</h4><p>La terre est travaillée à la main, en petites séries, pour garder le geste vivant.</p></div></div>
      <div><b>02</b><div><h4>Sécher & cuire</h4><p>Un séchage lent, puis deux cuissons qui donnent aux pièces leur solidité et leur voix.</p></div></div>
      <div><b>03</b><div><h4>Émailler & tresser</h4><p>Émaux minéraux et fibres naturelles : la matière s'habille sans jamais se masquer.</p></div></div>
    </div>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top"><div class="foot-brand">Atelier <em>Kora</em></div><p>Céramiques, vanneries et bois façonnés à la main, en petites séries, en Afrique de l'Ouest.</p></div>
    <div class="foot-grid"><div><h4>Boutique</h4><a>Vases & bols</a><a>Paniers & vanneries</a><a>Pièces en bois</a><a>Nouveautés</a></div><div><h4>L'atelier</h4><a>Notre histoire</a><a>Nos matières</a><a>Journal de l'atelier</a><a>Sur-mesure</a></div><div><h4>Aide</h4><a>Livraison</a><a>Entretien des pièces</a><a>Retours</a><a>Nous écrire</a></div><div><h4>Atelier</h4><span>Visites sur rendez-vous</span><span>Du mardi au samedi</span><span>10 h — 18 h</span></div></div>
    <div class="foot-bottom"><span>© 2026 Atelier Kora — Concept de démonstration</span><span>Site imaginé par Creative Lab</span></div>
  </div>
</footer>`;
  return { css, body };
}

/* ───────────────────────── PILOT ───────────────────────── */
function pilot() {
  const css = `
:root{--bg:#070D0C;--ink:#F3F6F1;--muted:rgba(216,228,221,.64);--line:rgba(255,255,255,.09);--accent:#2F7BFF;--card:#0F1716;--cream:#F4F6F1;--forest:#08110F;--footer-bg:#050A09;--footer-ink:#EEF3EE;--nav-ink:#fff;--hero-pos:56% 38%;--hero-scrim:linear-gradient(90deg,rgba(4,10,9,.95) 0%,rgba(4,10,9,.82) 34%,rgba(4,10,9,.26) 68%,rgba(4,10,9,.05) 100%),linear-gradient(to top,rgba(4,10,9,.55) 0%,transparent 36%)}
.brand i{width:11px;height:11px;border-radius:3px;background:linear-gradient(135deg,#5b9bff,#155EEF);transform:rotate(45deg)}
.hero__inner{padding-bottom:106px}
.kicker{color:#7fb0ff}
.display{font-size:clamp(54px,5.8vw,88px);line-height:.95;letter-spacing:-.055em;max-width:790px}
.lede{max-width:510px;font-size:17px}
.nav__cta{border-color:rgba(255,255,255,.26);background:#155EEF;border-color:#155EEF;padding:11px 20px}
.eyebrow{color:#7fb0ff}
.section{padding:104px 0}
.product{background:radial-gradient(80% 80% at 70% 0%,rgba(21,94,239,.16),transparent 60%),#0A1110}
.dash{background:#0E1615;border:1px solid rgba(255,255,255,.09);border-radius:22px;overflow:hidden;display:grid;grid-template-columns:206px 1fr;box-shadow:0 36px 70px rgba(0,0,0,.45)}
.dash__side{background:#090F0E;border-right:1px solid rgba(255,255,255,.06);padding:22px 16px}
.dash__side .brand{font-size:14px;margin:2px 8px 26px;letter-spacing:.12em}
.dash__side .brand i{width:9px;height:9px}
.dash__nav{display:flex;flex-direction:column;gap:4px;font-size:12.5px;color:rgba(220,232,225,.62)}
.dash__nav span{padding:9px 12px;border-radius:9px;display:flex;align-items:center;gap:9px}
.dash__nav span:before{content:"";width:6px;height:6px;border-radius:2px;background:currentColor;opacity:.55}
.dash__nav span.on{background:rgba(47,123,255,.16);color:#8fbaff}
.dash__main{padding:24px 26px}
.dash__hello small{font-family:'JetBrains Mono',monospace;font-size:9px;letter-spacing:.13em;text-transform:uppercase;color:rgba(220,232,225,.45)}
.dash__hello h3{font-size:22px;font-weight:500;letter-spacing:-.03em;margin-top:6px}
.kpis{display:grid;grid-template-columns:1.2fr 1fr 1fr;gap:12px;margin-top:20px}
.kpi{background:#121B1A;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:16px 17px;min-height:112px;display:flex;flex-direction:column;justify-content:space-between}
.kpi small{font-size:10px;letter-spacing:.06em;text-transform:uppercase;color:rgba(220,232,225,.5);font-family:'JetBrains Mono',monospace}
.kpi b{font-size:26px;letter-spacing:-.04em;font-weight:500}
.kpi span{font-size:10.5px;color:#7fb0ff}
.kpi--blue{background:linear-gradient(145deg,#3b82f6 0%,#155EEF 58%,#0b46d6 100%);border-color:transparent;box-shadow:0 14px 28px rgba(21,94,239,.25)}
.kpi--blue small,.kpi--blue span{color:rgba(255,255,255,.78)}
.kpi--blue span{color:#fff}
.dash__grid{display:grid;grid-template-columns:1.25fr .75fr;gap:12px;margin-top:12px}
.chart-card{background:#121B1A;border:1px solid rgba(255,255,255,.07);border-radius:14px;padding:16px 17px}
.chart-card h4{font-size:12px;font-weight:500;color:rgba(233,241,236,.86)}
.chart{display:flex;align-items:flex-end;gap:7px;height:122px;margin-top:16px;padding-bottom:6px;border-bottom:1px solid rgba(255,255,255,.08);position:relative}
.chart i{flex:1;border-radius:3px 3px 0 0;background:linear-gradient(180deg,#5b9bff,#155EEF);display:block;opacity:.95}
.chart i:nth-child(3n){background:linear-gradient(180deg,#315467,#1d3945)}
.chart-labels{display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:8.5px;color:rgba(220,232,225,.42);margin-top:8px}
.rows{display:flex;flex-direction:column;gap:12px;margin-top:14px}
.rows div{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:11.5px;color:rgba(233,241,236,.8);padding-bottom:10px;border-bottom:1px solid rgba(255,255,255,.06)}
.rows span{color:#7fb0ff;font-family:'JetBrains Mono',monospace;font-size:9px}
.features{padding-top:0}
.card{background:#0D1514}
.card h3{color:#F3F6F1}
.card p{color:rgba(216,228,221,.62)}
.card .ic{width:40px;height:40px;border-radius:12px;background:rgba(47,123,255,.15);border:1px solid rgba(77,141,255,.28);display:grid;place-items:center;color:#7fb0ff;font-family:'JetBrains Mono',monospace;font-size:13px;margin-bottom:22px}
.cta-band{background:linear-gradient(135deg,#155EEF 0%,#0b46d6 62%,#072a7e 100%);padding:82px 0;color:#fff}
.cta-band__inner{display:flex;align-items:flex-end;justify-content:space-between;gap:40px}
.cta-band h2{font-size:clamp(38px,4vw,58px);line-height:1;letter-spacing:-.05em;font-weight:500;max-width:660px}
.cta-band p{font-size:15px;line-height:1.65;color:rgba(255,255,255,.76);max-width:380px;margin-top:18px}
.cta-band .btn{background:#fff;color:#0a2f8f}
.cta-band .btn span{background:rgba(21,94,239,.12)}
`;
  const bars = [48, 67, 55, 78, 62, 88, 72, 95, 80, 100, 86, 93].map((h) => `<i style="height:${h}%"></i>`).join("");
  const body = `
<header class="nav"><div class="wrap nav__inner">
  <a class="brand" href="#">PILOT</a>
  <nav class="nav__links"><a>Produit</a><a>Solutions</a><a>Ressources</a><a>Tarifs</a></nav>
  <a class="nav__cta">Essayer Pilot</a>
</div></header>
<section class="hero">
  <img class="hero__img" src="/public/images/projects/pilot-hero.webp" alt="">
  <div class="hero__scrim"></div>
  <div class="hero__inner">
    <p class="kicker">Pilotage commercial — SaaS</p>
    <h1 class="display">Toute votre activité, lisible en un regard.</h1>
    <p class="lede">Pipeline, revenus, prévisions : Pilot réunit les bons indicateurs au bon moment, pour décider vite et avec confiance.</p>
    <div class="hero__actions"><a class="btn btn--blue">Démarrer un essai <span>→</span></a><a class="ghost">Découvrir le produit</a></div>
  </div>
</section>
<section class="section product">
  <div class="wrap">
    <div class="section-head"><div><p class="eyebrow">Le produit</p><h2 class="h2">Un cockpit pensé pour<br><em>décider vite.</em></h2></div><a class="text-link" style="color:#7fb0ff">Explorer les fonctionnalités →</a></div>
    <div class="dash">
      <aside class="dash__side">
        <div class="brand"><i></i>PILOT</div>
        <div class="dash__nav"><span class="on">Vue d'ensemble</span><span>Pipeline</span><span>Revenus</span><span>Clients</span><span>Équipe</span><span>Rapports</span></div>
      </aside>
      <div class="dash__main">
        <div class="dash__hello"><small>Mardi 14 mai · Vue d'ensemble</small><h3>Bonjour Camille, voici votre semaine.</h3></div>
        <div class="kpis">
          <div class="kpi kpi--blue"><small>Revenus récurrents</small><b>48 320 €</b><span>+12,4 % vs mois dernier</span></div>
          <div class="kpi"><small>Clients actifs</small><b>1 284</b><span>+86 ce mois</span></div>
          <div class="kpi"><small>Taux de conversion</small><b>6,8 %</b><span>+0,9 pt vs mois dernier</span></div>
        </div>
        <div class="dash__grid">
          <div class="chart-card"><h4>Revenus mensuels</h4><div class="chart">${bars}</div><div class="chart-labels"><span>Jan</span><span>Fév</span><span>Mar</span><span>Avr</span><span>Mai</span><span>Juin</span><span>Juil</span><span>Août</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Déc</span></div></div>
          <div class="chart-card"><h4>Alertes & actions</h4><div class="rows"><div>Devis à relancer <span>4</span></div><div>Opportunités chaudes <span>7</span></div><div>Objectif trimestre <span>72 %</span></div><div>Prévision fin de mois <span>54 100 €</span></div><div>Équipe en avance <span>3 / 4</span></div></div></div>
        </div>
      </div>
    </div>
  </div>
</section>
<section class="section features">
  <div class="wrap">
    <div class="grid-3">
      <div class="card"><div class="ic">01</div><h3>Les bons indicateurs, au bon moment</h3><p>Un tableau de bord hiérarchisé qui répond à trois questions : où en est-on, que se passe-t-il, que faut-il faire ensuite.</p></div>
      <div class="card"><div class="ic">02</div><h3>Des alertes vraiment actionnables</h3><p>Chaque signal est relié à une action concrète : relancer un devis, appeler un compte, ajuster une prévision.</p></div>
      <div class="card"><div class="ic">03</div><h3>Une vision d'équipe partagée</h3><p>Chacun voit sa part du pipeline et contribue à l'objectif commun, sans ressaisie ni tableur parallèle.</p></div>
    </div>
  </div>
</section>
<section class="cta-band">
  <div class="wrap cta-band__inner">
    <div><h2>Prêt à voir clair dans votre pipeline&nbsp;?</h2><p>Un aperçu de Pilot, adapté à votre organisation, suffit pour comprendre ce que vous pouvez piloter dès demain.</p></div>
    <a class="btn">Demander une démonstration <span>→</span></a>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top"><div class="foot-brand">Pilot<span style="color:#2F7BFF">.</span></div><p>Le tableau de bord commercial qui transforme la donnée en décisions concrètes.</p></div>
    <div class="foot-grid"><div><h4>Produit</h4><a>Vue d'ensemble</a><a>Pipeline & prévisions</a><a>Alertes</a><a>Rapports</a></div><div><h4>Solutions</h4><a>PME commerciales</a><a>Équipes en croissance</a><a>Directions générales</a><a>Sécurité & données</a></div><div><h4>Ressources</h4><a>Centre d'aide</a><a>Guide de démarrage</a><a>Journal produit</a><a>Nous écrire</a></div><div><h4>Pilot</h4><span>Essai accompagné</span><span>Réponse sous 1 jour ouvré</span><span>Support en français</span></div></div>
    <div class="foot-bottom"><span>© 2026 Pilot — Concept de démonstration</span><span>Site imaginé par Creative Lab</span></div>
  </div>
</footer>`;
  return { css, body };
}

/* ───────────────────────── TERRA NOVA ───────────────────────── */
function terra() {
  const css = `
:root{--bg:#F7F9FC;--ink:#0E2A5C;--muted:rgba(14,42,92,.66);--line:rgba(14,42,92,.12);--accent:#155EEF;--card:#FFFFFF;--cream:#fff;--forest:#0E2A5C;--footer-bg:#0E2A5C;--footer-ink:#F2F6FC;--nav-ink:#fff;--hero-pos:56% 32%;--hero-scrim:linear-gradient(90deg,rgba(6,22,48,.92) 0%,rgba(6,22,48,.78) 34%,rgba(6,22,48,.2) 70%),linear-gradient(to top,rgba(6,22,48,.55) 0%,transparent 38%)}
.brand i{border-radius:50% 0 50% 50%;background:#7fc99a;transform:rotate(-18deg)}
.kicker{color:#9dc2ff}
.display{font-size:clamp(54px,5.9vw,90px);line-height:.94;letter-spacing:-.055em;max-width:780px}
.eyebrow{color:#155EEF}
.section{padding:104px 0}
.tn-dash{background:#fff;border:1px solid rgba(14,42,92,.09);border-radius:22px;box-shadow:0 34px 70px rgba(14,42,92,.13);overflow:hidden}
.tn-top{display:flex;align-items:center;justify-content:space-between;padding:18px 24px;border-bottom:1px solid rgba(14,42,92,.08)}
.tn-top h3{font-size:17px;font-weight:500;letter-spacing:-.025em}
.tn-top span{font-family:'JetBrains Mono',monospace;font-size:9.5px;letter-spacing:.1em;text-transform:uppercase;color:rgba(14,42,92,.5)}
.tn-kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:18px 24px 0}
.tn-kpi{border:1px solid rgba(14,42,92,.09);border-radius:13px;padding:15px 16px;background:#FBFCFE}
.tn-kpi .ico{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;color:#fff;font-size:11px;font-family:'JetBrains Mono',monospace;background:#155EEF;margin-bottom:12px}
.tn-kpi:nth-child(2) .ico{background:#3E8E5A}.tn-kpi:nth-child(3) .ico{background:#D99A2B}.tn-kpi:nth-child(4) .ico{background:#0E2A5C}
.tn-kpi small{display:block;font-size:10px;color:rgba(14,42,92,.55);font-family:'JetBrains Mono',monospace;letter-spacing:.05em;text-transform:uppercase}
.tn-kpi b{display:block;font-size:22px;letter-spacing:-.035em;font-weight:600;margin-top:5px}
.tn-kpi em{display:block;font-style:normal;font-size:10px;color:#2E8B57;margin-top:4px}
.tn-body{display:grid;grid-template-columns:1.25fr .75fr;gap:12px;padding:12px 24px 24px}
.tn-panel{border:1px solid rgba(14,42,92,.09);border-radius:13px;background:#fff;padding:17px 18px}
.tn-panel h4{font-size:12.5px;font-weight:500}
.field{position:relative;height:182px;border-radius:10px;background:linear-gradient(135deg,#E8F1FB,#DEEBF8);overflow:hidden;margin-top:12px}
.plot{position:absolute;border-radius:8px;background:linear-gradient(135deg,#8CC99F,#5FA97A);border:1px solid rgba(255,255,255,.6);box-shadow:0 6px 12px rgba(30,80,55,.15)}
.plot:after{content:"";position:absolute;left:50%;top:50%;width:7px;height:7px;border-radius:50%;background:#fff;transform:translate(-50%,-50%);box-shadow:0 0 0 4px rgba(255,255,255,.28)}
.plot.p1{left:12%;top:12%;width:38%;height:36%;transform:rotate(-4deg)}
.plot.p2{left:44%;top:9%;width:34%;height:35%;transform:rotate(5deg)}
.plot.p3{left:31%;top:48%;width:31%;height:35%;transform:rotate(-6deg);background:linear-gradient(135deg,#71B98A,#3E8E5A)}
.plot.p4{left:63%;top:38%;width:25%;height:26%;transform:rotate(9deg);opacity:.6}
.field-label{position:absolute;background:#fff;border-radius:999px;font-family:'JetBrains Mono',monospace;font-size:8.5px;padding:5px 8px;color:#0E2A5C;box-shadow:0 6px 14px rgba(14,42,92,.12)}
.field-label.l1{left:22%;top:42%}.field-label.l2{right:16%;top:34%}.field-label.l3{left:14%;bottom:7%}
.tn-list{display:flex;flex-direction:column;gap:0;margin-top:8px}
.tn-list div{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-bottom:1px solid rgba(14,42,92,.08);font-size:11.5px;color:rgba(14,42,92,.86)}
.tn-list small{display:block;font-size:9.5px;color:rgba(14,42,92,.5);margin-top:2px}
.tn-list span{font-family:'JetBrains Mono',monospace;font-size:8.5px;padding:4px 7px;border-radius:999px;background:rgba(62,142,90,.12);color:#2E7D4F;white-space:nowrap}
.tn-list div:nth-child(2) span{background:rgba(21,94,239,.1);color:#155EEF}
.bars{display:flex;align-items:flex-end;gap:8px;height:116px;margin-top:16px;border-bottom:1px solid rgba(14,42,92,.1);padding:0 4px 5px}
.bars i{flex:1;border-radius:3px 3px 0 0;background:linear-gradient(180deg,#5b9bff,#155EEF);display:block}
.bars i:nth-child(2n){background:linear-gradient(180deg,#84c79a,#3E8E5A)}
.tn-features{padding-top:0}
.card{border-radius:18px}
.card .num{color:#155EEF}
.steps-band{background:#0E2A5C;color:#F3F7FD;padding:86px 0}
.steps-band .eyebrow{color:#9dc2ff}
.steps-band h2{font-size:clamp(36px,3.9vw,56px);line-height:1;letter-spacing:-.05em;font-weight:500;max-width:640px;margin-top:20px}
.steps-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;margin-top:48px}
.steps-grid>div{border-top:1px solid rgba(243,247,253,.24);padding-top:18px}
.steps-grid b{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.12em;color:#9dc2ff}
.steps-grid h4{font-size:18px;font-weight:500;letter-spacing:-.02em;margin-top:10px}
.steps-grid p{font-size:14px;line-height:1.65;color:rgba(243,247,253,.68);margin-top:8px}
.tn-cta{background:#EAF1FC;padding:72px 0}
.tn-cta__inner{display:flex;align-items:center;justify-content:space-between;gap:40px}
.tn-cta h3{font-size:clamp(30px,3vw,44px);letter-spacing:-.045em;font-weight:500;line-height:1.05}
.tn-cta p{font-size:14.5px;line-height:1.65;color:var(--muted);margin-top:12px;max-width:520px}
`;
  const bars = [44, 61, 52, 74, 66, 82, 71, 90, 84, 97, 88, 100].map((h) => `<i style="height:${h}%"></i>`).join("");
  const body = `
<header class="nav"><div class="wrap nav__inner">
  <a class="brand" href="#"><i></i>Terra Nova</a>
  <nav class="nav__links"><a>Plateforme</a><a>Parcelles</a><a>Récoltes</a><a>Ventes</a></nav>
  <a class="nav__cta">Demander une démo</a>
</div></header>
<section class="hero">
  <img class="hero__img" src="/public/images/projects/terra-nova-hero.webp" alt="">
  <div class="hero__scrim"></div>
  <div class="hero__inner">
    <p class="kicker">Agriculture & pilotage — Plateforme de gestion</p>
    <h1 class="display">La donnée au service du vivant.</h1>
    <p class="lede">Parcelles, récoltes, trésorerie et ventes directes : tout ce qui fait votre exploitation, réuni dans une interface claire, sur le terrain comme au bureau.</p>
    <div class="hero__actions"><a class="btn btn--blue">Découvrir la plateforme <span>→</span></a><a class="ghost">Voir les fonctionnalités</a></div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <div class="section-head"><div><p class="eyebrow">Le tableau de bord</p><h2 class="h2">Votre exploitation,<br><em>lisible en un regard.</em></h2></div><a class="text-link">Explorer la plateforme →</a></div>
    <div class="tn-dash">
      <div class="tn-top"><h3>Bonjour Aïcha, voici l'état de vos parcelles</h3><span>Mise à jour · aujourd'hui 08:30</span></div>
      <div class="tn-kpis">
        <div class="tn-kpi"><span class="ico">↗</span><small>Rendement prévu</small><b>24,8 t</b><em>+4,2 % vs 2025</em></div>
        <div class="tn-kpi"><span class="ico">▦</span><small>Parcelles actives</small><b>12</b><em>Sur 14 au total</em></div>
        <div class="tn-kpi"><span class="ico">✦</span><small>Récoltes cette semaine</small><b>6</b><em>3 prévues aujourd'hui</em></div>
        <div class="tn-kpi"><span class="ico">◈</span><small>Trésorerie</small><b>8 450 000 FCFA</b><em>+12,4 % ce mois</em></div>
      </div>
      <div class="tn-body">
        <div class="tn-panel"><h4>Carte des parcelles & santé des cultures</h4><div class="field"><span class="plot p1"></span><span class="plot p2"></span><span class="plot p3"></span><span class="plot p4"></span><span class="field-label l1">Zone Nord · Maïs (A1)</span><span class="field-label l2">Zone Est · Sorgho (A2)</span><span class="field-label l3">Maraîchage (B2)</span></div><div class="bars">${bars}</div></div>
        <div class="tn-panel"><h4>Calendrier des récoltes & prochaines tâches</h4><div class="tn-list"><div><div><b>Aujourd'hui · 14 mai</b><small>Parcelle A3 — Récolte maïs</small></div><span>Prêt</span></div><div><div><b>Demain · 15 mai</b><small>Parcelle B1 — Récolte maraîchage</small></div><span>En cours</span></div><div><div><b>17 mai</b><small>Parcelle B2 — Traitement bio</small></div><span>Planifié</span></div><div><div><b>19 mai</b><small>Parcelle C1 — Préparation sol</small></div><span>Planifié</span></div><div><div><b>Ventes directes</b><small>Panier hebdo · 28 abonnés</small></div><span>+18 %</span></div></div></div>
      </div>
    </div>
  </div>
</section>
<section class="section tn-features">
  <div class="wrap">
    <div class="grid-3">
      <div class="card"><b class="num">01</b><h3>Une vision claire de la semaine</h3><p>Rendement, parcelles, trésorerie : les indicateurs essentiels sont là, sans bruit ni tableur à assembler.</p></div>
      <div class="card"><b class="num">02</b><h3>Des décisions au bon moment</h3><p>La santé des cultures et le calendrier des récoltes signalent où porter l'attention, aujourd'hui et demain.</p></div>
      <div class="card"><b class="num">03</b><h3>Pensée pour le terrain</h3><p>Lisible en plein soleil, économe en données, utilisable d'une main : la plateforme suit l'équipe partout.</p></div>
    </div>
  </div>
</section>
<section class="steps-band">
  <div class="wrap">
    <p class="eyebrow">Du champ à la vente</p>
    <h2>Chaque récolte trouve sa juste valeur.</h2>
    <div class="steps-grid">
      <div><b>01 — Observer</b><h4>Suivre les parcelles</h4><p>Un plan simple et vivant de vos cultures, avec les zones à surveiller et l'humidité des sols.</p></div>
      <div><b>02 — Planifier</b><h4>Organiser les récoltes</h4><p>Un calendrier partagé qui répartit les équipes et anticipe les pics de travail.</p></div>
      <div><b>03 — Valoriser</b><h4>Vendre en direct</h4><p>Paniers, débouchés et encaissements suivis au même endroit, pour garder la maîtrise de la marge.</p></div>
    </div>
  </div>
</section>
<section class="tn-cta">
  <div class="wrap tn-cta__inner">
    <div><h3>Une exploitation plus sereine se pilote.</h3><p>Découvrez comment Terra Nova s'adapte à vos cultures, votre équipe et votre organisation.</p></div>
    <a class="btn btn--blue">Parler de mon exploitation <span>→</span></a>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top"><div class="foot-brand">Terra <em>Nova</em></div><p>La plateforme de gestion et de vente directe pensée pour les exploitations agricoles ouest-africaines.</p></div>
    <div class="foot-grid"><div><h4>Plateforme</h4><a>Tableau de bord</a><a>Parcelles</a><a>Récoltes</a><a>Ventes</a></div><div><h4>Métiers</h4><a>Maraîchage</a><a>Céréales</a><a>Arboriculture</a><a>Coopératives</a></div><div><h4>Ressources</h4><a>Guide de démarrage</a><a>Aide terrain</a><a>Journal</a><a>Nous écrire</a></div><div><h4>Terra Nova</h4><span>Démonstration sur rendez-vous</span><span>Accompagnement à la mise en route</span><span>Support en français</span></div></div>
    <div class="foot-bottom"><span>© 2026 Terra Nova — Concept de démonstration</span><span>Site imaginé par Creative Lab</span></div>
  </div>
</footer>`;
  return { css, body };
}

/* ───────────────────────── VOLT ───────────────────────── */
function volt() {
  const css = `
:root{--bg:#05080B;--ink:#F5F5F0;--muted:rgba(235,240,245,.64);--line:rgba(255,255,255,.1);--accent:#155EEF;--card:#0B1118;--cream:#F5F5F0;--forest:#080B0A;--footer-bg:#030608;--footer-ink:#F5F5F0;--nav-ink:#fff;--hero-pos:center 38%;--hero-scrim:linear-gradient(to top,rgba(3,6,10,.9) 0%,rgba(3,6,10,.2) 52%,rgba(3,6,10,.08) 100%),linear-gradient(90deg,rgba(3,6,10,.45) 0%,transparent 48%)}
.brand{font-size:26px;font-weight:700;letter-spacing:-.05em}
.brand i{width:8px;height:22px;border-radius:2px;background:#155EEF;transform:skewX(-14deg)}
.nav__links{text-transform:uppercase;font-family:'JetBrains Mono',monospace;font-size:10.5px;letter-spacing:.12em}
.nav__cta{background:#155EEF;border-color:#155EEF;padding:12px 20px}
.hero__inner{padding-bottom:88px}
.kicker{color:#7fb0ff}
.display{font-size:clamp(86px,10.4vw,158px);font-weight:600;line-height:.82;letter-spacing:-.075em;text-transform:uppercase;max-width:1060px}
.display span{color:#2F7BFF}
.lede{font-size:16.5px;letter-spacing:.01em;max-width:460px}
.hero__tag{display:inline-flex;align-items:center;gap:10px;margin-left:10px;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:rgba(255,255,255,.66)}
.hero__tag i{width:6px;height:6px;border-radius:50%;background:#2F7BFF;box-shadow:0 0 0 4px rgba(47,123,255,.24)}
.marquee-band{background:#155EEF;color:#fff;overflow:hidden;white-space:nowrap;padding:20px 0;transform:rotate(-1.4deg) scale(1.02);margin:-10px 0;position:relative;z-index:3}
.marquee-band div{display:inline-flex;gap:34px;font-size:24px;font-weight:600;letter-spacing:-.035em;text-transform:uppercase}
.marquee-band b{font-weight:400;opacity:.6}
.manifesto{padding-top:130px}
.manifesto .display{font-size:clamp(56px,6.5vw,98px);line-height:.9;max-width:1020px;letter-spacing:-.065em}
.manifesto .display em{font-family:'Instrument Serif',Georgia,serif;text-transform:none;font-style:italic;font-weight:400;letter-spacing:-.02em;color:#7fb0ff}
.manifesto .body-copy{margin-top:26px;max-width:540px;color:rgba(235,240,245,.64)}
.chapters{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:58px}
.chapter{position:relative;min-height:250px;border-radius:22px;border:1px solid rgba(255,255,255,.1);overflow:hidden;padding:24px;display:flex;flex-direction:column;justify-content:space-between;background:#0A1017}
.chapter:before{content:"";position:absolute;right:-34px;top:-34px;width:190px;height:190px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#6b9fff,#155EEF 52%,#07225c);filter:blur(1px);opacity:.9}
.chapter:nth-child(2):before{border-radius:28px;transform:rotate(22deg);right:-46px;top:-24px;background:linear-gradient(145deg,#8fb8ff,#155EEF 55%,#0a2f8f)}
.chapter:nth-child(3):before{border-radius:50% 50% 12px 50%;background:linear-gradient(145deg,#c6dbff,#2f7bff 50%,#0b2b7a)}
.chapter .num{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.14em;color:#7fb0ff}
.chapter h3{font-size:34px;line-height:.95;letter-spacing:-.045em;font-weight:500;position:relative;z-index:1}
.chapter p{font-size:13px;line-height:1.6;color:rgba(235,240,245,.62);position:relative;z-index:1;max-width:250px}
.film{background:#0A0F16;padding:100px 0;margin-top:110px}
.film-grid{display:grid;grid-template-columns:1.15fr .85fr;gap:70px;align-items:center}
.film-frame{position:relative;aspect-ratio:16/10;border-radius:24px;overflow:hidden;background:#0e1622;border:1px solid rgba(255,255,255,.1)}
.film-frame img{width:100%;height:100%;object-fit:cover;object-position:center 38%}
.film-frame:after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(3,6,10,.64),transparent 55%)}
.film-frame .play{position:absolute;z-index:2;left:50%;top:50%;width:76px;height:76px;border-radius:50%;transform:translate(-50%,-50%);background:#155EEF;display:grid;place-items:center;color:#fff;font-size:20px;box-shadow:0 0 0 12px rgba(21,94,239,.22),0 20px 40px rgba(0,0,0,.35)}
.film-frame .cap{position:absolute;z-index:2;left:24px;bottom:22px;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.13em;text-transform:uppercase;color:rgba(255,255,255,.74)}
.film h2{font-size:clamp(38px,4.1vw,58px);line-height:.98;letter-spacing:-.055em;font-weight:500}
.film h2 em{font-family:'Instrument Serif',Georgia,serif;font-style:italic;font-weight:400;letter-spacing:-.015em;color:#7fb0ff}
.film .body-copy{color:rgba(235,240,245,.64);margin-top:22px}
.cta{background:linear-gradient(135deg,#155EEF 0%,#0b46d6 58%,#061f66 100%);padding:84px 0}
.cta__inner{display:flex;align-items:flex-end;justify-content:space-between;gap:40px}
.cta h2{font-size:clamp(46px,5.2vw,78px);line-height:.86;letter-spacing:-.065em;font-weight:600;text-transform:uppercase;max-width:760px}
.cta p{font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:rgba(255,255,255,.7);margin-top:18px}
.cta .btn{background:#F5F5F0;color:#061a52}
.cta .btn span{background:rgba(6,26,82,.1)}
`;
  const band = `<div class="marquee-band"><div><span>Énergie</span><b>✦</b><span>Mouvement</span><b>✦</b><span>Impact</span><b>✦</b><span>Énergie</span><b>✦</b><span>Mouvement</span><b>✦</b><span>Impact</span><b>✦</b><span>Énergie</span><b>✦</b><span>Mouvement</span><b>✦</b><span>Impact</span><b>✦</b><span>Énergie</span><b>✦</b><span>Mouvement</span><b>✦</b></div></div>`;
  const body = `
<header class="nav"><div class="wrap nav__inner">
  <a class="brand" href="#"><i></i>VOLT</a>
  <nav class="nav__links"><a>Campagne</a><a>Films</a><a>Studio</a><a>Contact</a></nav>
  <a class="nav__cta">Voir le film</a>
</div></header>
<section class="hero">
  <img class="hero__img" src="/public/images/projects/volt-hero.webp" alt="">
  <div class="hero__scrim"></div>
  <div class="hero__inner">
    <p class="kicker">Énergie · Mouvement · Impact — Campagne 2026</p>
    <h1 class="display">Make it <span>move.</span></h1>
    <div class="hero__actions"><a class="btn btn--blue">Voir le film <span>→</span></a><span class="hero__tag"><i></i>30 secondes · Film & déclinaisons sociales</span></div>
  </div>
</section>
${band}
<section class="section manifesto">
  <div class="wrap">
    <p class="eyebrow">Le manifeste</p>
    <h2 class="display">L'énergie ne s'explique pas, <em>elle se ressent.</em></h2>
    <p class="body-copy">Trois temps, une seule impulsion. Volt installe son énergie par le mouvement : typographie cinétique, formes 3D et montage rythmé, pensés pour arrêter le pouce et rester en mémoire.</p>
    <div class="chapters">
      <div class="chapter"><span class="num">01 — Tension</span><div><h3>Le calme<br>avant l'élan.</h3><p>Une seconde de silence, un point de lumière bleue, puis tout accélère.</p></div></div>
      <div class="chapter"><span class="num">02 — Impulsion</span><div><h3>Le mouvement<br>qui entraîne.</h3><p>La typographie se déforme, les formes 3D tournent, le rythme s'installe.</p></div></div>
      <div class="chapter"><span class="num">03 — Impact</span><div><h3>Une énergie<br>qui reste.</h3><p>Un final solaire, un signe simple : Volt s'installe dans les esprits.</p></div></div>
    </div>
  </div>
</section>
<section class="film">
  <div class="wrap film-grid">
    <div class="film-frame"><img src="/public/images/projects/volt-hero.webp" alt=""><span class="play">▶</span><span class="cap">Volt — Make it move · 30 sec</span></div>
    <div><p class="eyebrow">Le film</p><h2>Un manifeste visuel<br><em>en trois temps.</em></h2><p class="body-copy">Décliné en 30, 15, 10 et 6 secondes pour les réseaux sociaux, le film passe du format horizontal au vertical sans jamais perdre son rythme.</p><p class="body-copy">Direction artistique, animation 2D/3D, sound design et montage : chaque détail sert l'énergie de la marque.</p></div>
  </div>
</section>
<section class="cta">
  <div class="wrap cta__inner">
    <div><h2>Prêt à faire bouger votre marque&nbsp;?</h2><p>Campagne · Motion design · Réseaux sociaux</p></div>
    <a class="btn">Parlons de votre film <span>→</span></a>
  </div>
</section>
<footer class="site-footer">
  <div class="wrap">
    <div class="foot-top"><div class="foot-brand" style="font-weight:700;letter-spacing:-.06em">VOLT<span style="color:#155EEF">.</span></div><p>Énergie, mouvement, impact. Une marque qui ne passe pas inaperçue.</p></div>
    <div class="foot-grid"><div><h4>Campagne</h4><a>Le film</a><a>Déclinaisons sociales</a><a>Making-of</a><a>Direction artistique</a></div><div><h4>Studio</h4><a>Motion design</a><a>Films de marque</a><a>Sound design</a><a>Formats & livrables</a></div><div><h4>Contact</h4><a>Parler d'un projet</a><a>Presse</a><a>Partenariats</a><a>Nous écrire</a></div><div><h4>Volt</h4><span>Campagne 2026</span><span>Film 30 secondes</span><span>Concept de démonstration</span></div></div>
    <div class="foot-bottom"><span>© 2026 Volt — Concept de démonstration</span><span>Campagne imaginée par Creative Lab</span></div>
  </div>
</footer>`;
  return { css, body };
}

const SITES = { "maison-elea": elea, "maison-baobab": baobab, "atelier-kora": kora, "pilot": pilot, "terra-nova": terra, "volt": volt };

function htmlFor(slug) {
  const { css, body } = SITES[slug]();
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${slug} — aperçu</title><style>${BASE_CSS}${css}</style></head><body>${body}</body></html>`;
}

const FPS = 24;
const SCROLL_SECONDS = 6.2;
const TOP_HOLD = 0.55;
const BOTTOM_HOLD = 1.15;
const VIEW = { width: 1440, height: 720 };

async function run(server) {
  const port = server.address().port;
  const wanted = process.argv.slice(2);
  const slugs = wanted.length ? wanted : Object.keys(SITES);
  const browser = await chromium.launch({
    executablePath: CHROME,
    headless: true,
    args: ["--force-device-scale-factor=1", "--hide-scrollbars", "--font-render-hinting=none"],
  });
  const context = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 1 });
  const page = await context.newPage();

  for (const slug of slugs) {
    if (!SITES[slug]) { console.log("slug inconnu", slug); continue; }
    const htmlPath = path.join(SITE_WORK, `${slug}.html`);
    fs.writeFileSync(htmlPath, htmlFor(slug), "utf8");
    await page.goto(`http://127.0.0.1:${port}/.preview-sites/${slug}.html`, { waitUntil: "networkidle" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
    await page.evaluate(async () => {
      await Promise.all(Array.from(document.images).map((img) => img.decode ? img.decode().catch(() => {}) : Promise.resolve()));
    });
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);
    const maxScroll = await page.evaluate(() => Math.max(0, document.documentElement.scrollHeight - window.innerHeight));
    console.log(`\n[${slug}] hauteur page ${await page.evaluate(() => document.documentElement.scrollHeight)} px — défilement ${maxScroll} px`);

    // Poster (haut de page)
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
    const topFrames = Math.round(TOP_HOLD * FPS);
    const scrollFrames = Math.round(SCROLL_SECONDS * FPS);
    const bottomFrames = Math.round(BOTTOM_HOLD * FPS);

    for (let i = 0; i < topFrames; i++) await snap();
    for (let i = 0; i < scrollFrames; i++) {
      const p = i / (scrollFrames - 1);
      const eased = -(Math.cos(Math.PI * p) - 1) / 2;
      const y = Math.round(maxScroll * eased);
      await page.evaluate((yy) => window.scrollTo(0, yy), y);
      await snap();
    }
    await page.evaluate((yy) => window.scrollTo(0, yy), maxScroll);
    for (let i = 0; i < bottomFrames; i++) await snap();

    const mp4 = path.join(OUT, `${slug}.mp4`);
    execFileSync(FFMPEG, [
      "-y", "-hide_banner", "-loglevel", "error",
      "-framerate", String(FPS), "-i", path.join(framesDir, "frame-%05d.jpg"),
      "-c:v", "libx264", "-preset", "slow", "-crf", "26", "-pix_fmt", "yuv420p",
      "-profile:v", "high", "-movflags", "+faststart", "-an", mp4,
    ], { stdio: "inherit" });
    const kb = Math.round(fs.statSync(mp4).size / 1024);
    console.log(`[${slug}] OK — ${frame} images (${(frame / FPS).toFixed(1)} s) → ${path.relative(ROOT, mp4)} (${kb} Ko) · poster ${Math.round(fs.statSync(posterPath).size / 1024)} Ko`);
    fs.rmSync(framesDir, { recursive: true, force: true });
  }

  await context.close();
  await browser.close();
}

const server = await startServer();
try { await run(server); } finally { server.close(); }
