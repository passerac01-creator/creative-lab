/* Source unique du logo Creative Lab (géométrie du symbole et de l'écriture).
   Trois formes : icône, logo en ligne, logo carré. Utilisé par make-assets.mjs. */
export const BLUE = "#155EEF";
export const INK = "#06152C";
export const SOFT_ON_LIGHT = "#6B7487";
export const SOFT_ON_DARK = "#9AA3B5";
export const SMALL_ON_LIGHT = "#3B4459";
export const SMALL_ON_DARK = "#CDD0D6";

const n = (v) => Number(v.toFixed(2));
const OPEN = (56.7 * Math.PI) / 180;
const openC = (r, x, y) => {
  const ex = n(x + r * Math.cos(OPEN));
  const dy = r * Math.sin(OPEN);
  return `M${ex} ${n(y - dy)}A${r} ${r} 0 1 0 ${ex} ${n(y + dy)}`;
};

/** Symbole dans un repère 100 × 100. */
export const MARK = { c: openC(18.7, 52, 50), stroke: 7.8, dot: { cx: 64.7, cy: 50, r: 5.8 }, radius: 20.5 };
/** Grossissement du C dans le carré : plus le carré est petit, plus le C est grand. */
export const ZOOM = { ui: 1.3, icon: 1.55 };

/* Lettres : cercles de rayon 50, trait 21 (même rapport que le C du symbole). */
export const STROKE = 21;
const eEnd = `${n(50 + 50 * Math.cos(0.8))} ${n(50 + 50 * Math.sin(0.8))}`;
const GLYPHS = {
  c: { d: openC(50, 50, 50), w: 84, l: "r", r: "o" },
  r: { d: "M0 100V0M0 50C0 18 17 0 42 0", w: 42, l: "s", r: "o" },
  e: { d: `M0 50H100A50 50 0 1 0 ${eEnd}`, w: 100, l: "r", r: "r" },
  a: { d: "M100 50A50 50 0 1 0 0 50A50 50 0 1 0 100 50M100 0V100", w: 100, l: "r", r: "s" },
  t: { d: "M20 -42V68A32 32 0 0 0 52 100M-4 0H50", w: 52, l: "o", r: "o" },
  i: { d: "M0 0V100", w: 0, l: "s", r: "s", dot: true },
  v: { d: "M0 0L42 100L84 0", w: 84, l: "o", r: "o" },
  l: { d: "M0 -48V68A32 32 0 0 0 32 100H34", w: 34, l: "s", r: "t" },
  b: { d: "M0 -48V100M0 50A50 50 0 1 0 100 50A50 50 0 1 0 0 50", w: 100, l: "s", r: "r" },
};
const GAP = { rr: 35, rs: 43, sr: 43, ss: 50, ro: 32, or: 28, so: 36, os: 32, oo: 28, tr: 32 };

function set(text, start = 0) {
  let x = start;
  let prev = null;
  let dot = null;
  const letters = [];
  for (const ch of text) {
    const g = GLYPHS[ch];
    if (prev) x += GAP[prev + g.l];
    letters.push({ x: n(x), d: g.d });
    if (g.dot) dot = { cx: n(x), cy: -42, r: 15 };
    x += g.w;
    prev = g.r;
  }
  return { letters, dot, end: x };
}

const first = set("creative");
const second = set("lab", first.end + 76);
/** Écriture « creative lab » sur une ligne. */
export const WORDMARK = {
  viewBox: `-10.5 -58.5 ${n(second.end + 21)} 169`,
  width: n(second.end + 21),
  height: 169,
  creative: first.letters,
  dot: first.dot,
  lab: second.letters,
};

/* « lab » en petit, centré sous « creative » (version carrée) : le l a une courbe
   plus longue et les lettres sont espacées, pour rester lisibles. */
const small = (() => {
  const k = 0.42;
  const xa = 62 + 52;
  const xb = xa + 100 + 80;
  const w = xb + 100;
  return {
    transform: `translate(${n((first.end - w * k) / 2)} 166.66) scale(${k})`,
    stroke: n(12 / k),
    letters: [
      { x: 0, d: "M0 -48V56A44 44 0 0 0 44 100H62" },
      { x: xa, d: GLYPHS.a.d },
      { x: xb, d: GLYPHS.b.d },
    ],
  };
})();

const paths = (letters) => letters.map((l) => `<path d="${l.d}"${l.x ? ` transform="translate(${l.x} 0)"` : ""}/>`).join("");
const open = (w, h, vb, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${n(w)}" height="${n(h)}" viewBox="${vb}" fill="none">${body}</svg>`;

/** Palettes : couleur (fond clair / sombre) et une seule couleur (C évidé). */
export const PALETTES = {
  "fond-clair": { tile: BLUE, sign: "#FFFFFF", ink: INK, dot: BLUE, soft: SOFT_ON_LIGHT, small: SMALL_ON_LIGHT },
  "fond-sombre": { tile: BLUE, sign: "#FFFFFF", ink: "#FFFFFF", dot: BLUE, soft: SOFT_ON_DARK, small: SMALL_ON_DARK },
  "une-couleur-encre": { tile: INK, sign: null, ink: INK, dot: INK, soft: INK, small: INK },
  "une-couleur-blanc": { tile: "#FFFFFF", sign: null, ink: "#FFFFFF", dot: "#FFFFFF", soft: "#FFFFFF", small: "#FFFFFF" },
};

let uid = 0;
/** Symbole seul, sans balise svg, dans un repère 100 × 100. */
export function markBody(p, zoom = ZOOM.icon, radius = MARK.radius) {
  const sign = (color) =>
    `<g transform="translate(50 50) scale(${zoom}) translate(-50 -50)"><path d="${MARK.c}" stroke="${color}" stroke-width="${MARK.stroke}" stroke-linecap="round"/><circle cx="${MARK.dot.cx}" cy="${MARK.dot.cy}" r="${MARK.dot.r}" fill="${color}"/></g>`;
  if (p.sign) return `<rect width="100" height="100" rx="${radius}" fill="${p.tile}"/>${sign(p.sign)}`;
  const id = `c${++uid}`;
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/>${sign("#000")}</mask><rect width="100" height="100" rx="${radius}" fill="${p.tile}" mask="url(#${id})"/>`;
}
const creativeBody = (p) =>
  `<g stroke="${p.ink}" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round">${paths(WORDMARK.creative)}</g><circle cx="${WORDMARK.dot.cx}" cy="${WORDMARK.dot.cy}" r="${WORDMARK.dot.r}" fill="${p.dot}"/>`;

export const iconSvg = (p = PALETTES["fond-clair"], size = 100, zoom, radius) =>
  open(size, size, "0 0 100 100", markBody(p, zoom, radius));

/** Logo en ligne : icône + « creative lab ». `size` = hauteur de l'icône. */
export function lineSvg(p = PALETTES["fond-clair"], size = 100) {
  const S = 0.7 / 1.76; // échelle de l'écriture par rapport à l'icône
  const x = 132 + 10.5 * S;
  const W = 132 + WORDMARK.width * S;
  const y = 50 - (WORDMARK.height * S) / 2 + 58.5 * S;
  const body = `${markBody(p, ZOOM.ui)}<g transform="translate(${n(x)} ${n(y)}) scale(${S.toFixed(5)})">${creativeBody(p)}<g stroke="${p.soft}" stroke-width="${STROKE}" stroke-linecap="round" stroke-linejoin="round">${paths(WORDMARK.lab)}</g></g>`;
  return open((size * W) / 100, size, `0 0 ${n(W)} 100`, body);
}

/** Logo carré : grande icône, « creative » à sa largeur, « lab » centré. `size` = largeur. */
export function squareSvg(p = PALETTES["fond-clair"], size = 100) {
  const S = 100 / (first.end + 21);
  const H = 108 + (58.5 + 166.66 + 42 + 6) * S;
  const body = `${markBody(p, ZOOM.icon)}<g transform="translate(${n(10.5 * S)} ${n(108 + 58.5 * S)}) scale(${S.toFixed(5)})">${creativeBody(p)}<g transform="${small.transform}" stroke="${p.small}" stroke-width="${small.stroke}" stroke-linecap="round" stroke-linejoin="round">${paths(small.letters)}</g></g>`;
  return open(size, (size * H) / 100, `0 0 100 ${n(H)}`, body);
}

/** Module TypeScript consommé par src/components/ui/Logo.tsx. */
export const geometryModule = () => `/* Fichier généré par scripts/make-assets.mjs — modifier scripts/brand-logo.mjs. */
export const LOGO_MARK = ${JSON.stringify({ ...MARK, zoom: ZOOM.ui }, null, 2)} as const;

export const LOGO_WORDMARK = ${JSON.stringify({ ...WORDMARK, stroke: STROKE }, null, 2)} as const;
`;
