/* Source unique du logo Creative Lab (géométrie du symbole et de l'écriture).
   Trois formes : icône, logo en ligne, logo carré. Utilisé par make-assets.mjs. */
export const BLUE = "#155EEF";
export const INK = "#06152C";
export const SOFT_ON_LIGHT = "#6B7487";
export const SOFT_ON_DARK = "#9AA3B5";
export const SMALL_ON_LIGHT = "#3B4459";
export const SMALL_ON_DARK = "#CDD0D6";

const n = (v) => Number(v.toFixed(2));

/* Symbole : le C et son point tiennent dans un carré de 64, centré dans l'icône de 100.
   Le C suit une ellipse aux angles un peu carrés (K), avec des bouts coupés net. */
const SIDE = 64;
const STROKE = 13.2;
const DOT = 16.4;
const K = 0.64;
const CUT = 20; // longueur retirée de chaque côté de l'ouverture

/** Fin d'une courbe de Bézier, une fois retirée la longueur `cut` depuis son début. */
function trimStart(p, cut) {
  const at = (t) => [0, 1].map((i) => (1 - t) ** 3 * p[0][i] + 3 * (1 - t) ** 2 * t * p[1][i] + 3 * (1 - t) * t * t * p[2][i] + t ** 3 * p[3][i]);
  let t = 0;
  let length = 0;
  let prev = p[0];
  while (length < cut && t < 1) {
    t += 0.0005;
    const q = at(t);
    length += Math.hypot(q[0] - prev[0], q[1] - prev[1]);
    prev = q;
  }
  const mid = (a, b) => [0, 1].map((i) => a[i] + (b[i] - a[i]) * t);
  const [a, b, c] = [mid(p[0], p[1]), mid(p[1], p[2]), mid(p[2], p[3])];
  const [d, e] = [mid(a, b), mid(b, c)];
  return [mid(d, e), e, c, p[3]];
}

/** Symbole dans un repère 100 × 100. */
export const MARK = (() => {
  const w = SIDE - STROKE / 2 - DOT / 2;
  const h = SIDE - STROKE;
  const left = 50 - SIDE / 2 + STROKE / 2;
  const right = left + w;
  const x = left + w / 2;
  const top = 50 - h / 2;
  const k = 1 - K;
  const [m, c1, c2, end] = trimStart([[right, 50], [right, top + (h / 2) * k], [x + (w / 2) * K, top], [x, top]], CUT);
  const pt = ([a, b]) => `${n(a)} ${n(b)}`;
  const low = ([a, b]) => [a, 100 - b];
  const c = `M${pt(m)}C${pt(c1)} ${pt(c2)} ${pt(end)}C${n(x - (w / 2) * K)} ${n(top)} ${n(left)} ${n(top + (h / 2) * k)} ${n(left)} 50C${n(left)} ${n(100 - top - (h / 2) * k)} ${n(x - (w / 2) * K)} ${n(100 - top)} ${pt(low(end))}C${pt(low(c2))} ${pt(low(c1))} ${pt(low(m))}`;
  return {
    c,
    stroke: STROKE,
    dot: { x: n(right - DOT / 2), y: n(50 - DOT / 2), size: DOT, rx: n(DOT * 0.3) },
    /** Déplacement du point jusqu'au cœur du C (animation au survol). */
    travel: n(w / 2),
    radius: 20.5,
  };
})();

/* Tracés de Space Grotesk (1000 unités par cadratin, ligne de base à y = 0).
   Le « l » est le « t » de la police sans sa barre, tige montée à 700. */
const BOLD = {
  c: "M303 14Q231 14 172 -16Q114 -46 80 -103Q46 -160 46 -241V-255Q46 -336 80 -393Q114 -450 172 -480Q231 -510 303 -510Q374 -510 425 -485Q476 -460 508 -416Q539 -373 549 -318L427 -292Q423 -322 409 -346Q395 -370 370 -384Q344 -398 306 -398Q268 -398 238 -382Q207 -365 190 -332Q172 -300 172 -253V-243Q172 -196 190 -164Q207 -131 238 -114Q268 -98 306 -98Q363 -98 392 -128Q422 -157 430 -205L552 -176Q539 -123 508 -80Q476 -36 425 -11Q374 14 303 14Z",
  r: "M70 0V-496H194V-440H212Q223 -470 248 -484Q274 -498 308 -498H368V-386H306Q258 -386 227 -360Q196 -335 196 -282V0Z",
  e: "M296 14Q222 14 166 -18Q109 -49 78 -106Q46 -164 46 -242V-254Q46 -332 77 -390Q108 -447 164 -478Q220 -510 294 -510Q367 -510 421 -478Q475 -445 505 -388Q535 -330 535 -254V-211H174Q176 -160 212 -128Q248 -96 300 -96Q353 -96 378 -119Q403 -142 416 -170L519 -116Q505 -90 478 -60Q452 -29 408 -8Q364 14 296 14ZM175 -305H407Q403 -348 372 -374Q342 -400 293 -400Q242 -400 212 -374Q182 -348 175 -305Z",
  a: "M224 14Q171 14 129 -4Q87 -23 62 -58Q38 -94 38 -145Q38 -196 62 -230Q87 -265 130 -282Q174 -300 230 -300H366V-328Q366 -363 344 -386Q322 -408 274 -408Q227 -408 204 -386Q181 -365 174 -331L58 -370Q70 -408 96 -440Q123 -471 168 -490Q212 -510 276 -510Q374 -510 431 -461Q488 -412 488 -319V-134Q488 -104 516 -104H556V0H472Q435 0 411 -18Q387 -36 387 -66V-67H368Q364 -55 350 -36Q336 -16 306 -1Q276 14 224 14ZM246 -88Q299 -88 332 -118Q366 -147 366 -196V-206H239Q204 -206 184 -191Q164 -176 164 -149Q164 -122 185 -105Q206 -88 246 -88Z",
  t: "M260 0Q211 0 180 -30Q150 -61 150 -112V-392H26V-496H150V-650H276V-496H412V-392H276V-134Q276 -104 304 -104H400V0Z",
  i: "M70 0V-496H196V0ZM133 -554Q99 -554 76 -576Q52 -598 52 -634Q52 -670 76 -692Q99 -714 133 -714Q168 -714 191 -692Q214 -670 214 -634Q214 -598 191 -576Q168 -554 133 -554Z",
  v: "M174 0 16 -496H150L265 -92H283L398 -496H532L374 0Z",
  b: "M368 14Q301 14 265 -9Q229 -32 212 -60H194V0H70V-700H196V-439H214Q225 -457 244 -473Q262 -489 292 -500Q323 -510 368 -510Q428 -510 479 -480Q530 -451 561 -394Q592 -337 592 -256V-240Q592 -159 561 -102Q530 -45 479 -16Q428 14 368 14ZM330 -96Q388 -96 427 -134Q466 -171 466 -243V-253Q466 -325 428 -362Q389 -400 330 -400Q272 -400 233 -362Q194 -325 194 -253V-243Q194 -171 233 -134Q272 -96 330 -96Z",
  l: "M180 0Q131 0 100.5 -30.5Q70 -61 70 -112V-700H196V-134Q196 -104 224 -104H320V0Z",
};
const MEDIUM = {
  a: "M229 14Q176 14 134 -4Q93 -22 68 -57Q44 -92 44 -142Q44 -193 68 -226Q93 -260 135 -277Q178 -294 232 -294H382V-326Q382 -369 356 -395Q330 -421 276 -421Q223 -421 195 -396Q167 -371 158 -331L62 -362Q74 -402 101 -434Q127 -467 171 -487Q215 -507 277 -507Q373 -507 428 -458Q483 -409 483 -319V-116Q483 -86 511 -86H553V0H476Q441 0 419 -18Q397 -36 397 -67V-70H382Q374 -55 358 -35Q342 -15 311 0Q280 14 229 14ZM244 -71Q306 -71 344 -107Q382 -142 382 -204V-214H238Q197 -214 172 -197Q147 -179 147 -145Q147 -111 173 -91Q199 -71 244 -71Z",
  b: "M361 14Q289 14 250 -12Q212 -38 193 -70H177V0H76V-700H179V-426H195Q207 -446 227 -464Q247 -483 280 -495Q313 -507 361 -507Q423 -507 475 -477Q527 -447 558 -390Q589 -333 589 -254V-239Q589 -159 557 -103Q526 -46 474 -16Q423 14 361 14ZM331 -76Q398 -76 442 -119Q485 -162 485 -242V-251Q485 -330 442 -373Q399 -416 331 -416Q265 -416 221 -373Q178 -330 178 -251V-242Q178 -162 221 -119Q265 -76 331 -76Z",
  l: "M175 0Q129.6 0 103 -26.8Q76 -53.7 76 -99.4V-700H179V-116.5Q179 -86.5 208 -86.5H310V0Z",
};
/* Position de chaque lettre : approche de -5,5 % (gras) et de +6 % (petit « lab »). */
const CREATIVE = [["c",0],["r",531],["e",854],["a",1376],["t",1863],["i",2264],["v",2475],["e",2954]];
const LAB = [["l",3675],["a",3994],["b",4517]];
const SMALL_LAB = [["l",0],["a",412],["b",1049]];
/* Bords visibles : du « c » au « e » de creative, puis jusqu'au « b » de lab. */
const LEFT = 46;
const CREATIVE_RIGHT = 3489;
const RIGHT = 5109;
const SMALL_LEFT = 76;
const SMALL_RIGHT = 1638;

const letter = (set) => ([ch, x]) => ({ x, d: set[ch] });
/** Écriture « creative lab » sur une ligne. */
export const WORDMARK = {
  viewBox: `${LEFT} -714 ${RIGHT - LEFT} 728`,
  creative: CREATIVE.map(letter(BOLD)),
  lab: LAB.map(letter(BOLD)),
};

const paths = (list) => list.map((l) => `<path d="${l.d}"${l.x ? ` transform="translate(${l.x} 0)"` : ""}/>`).join("");
const group = (list, color, x, y, scale) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${scale.toFixed(5)})" fill="${color}">${paths(list)}</g>`;
const open = (w, h, vb, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${n(w)}" height="${n(h)}" viewBox="${vb}" fill="none">${body}</svg>`;

/** Palettes : couleur (fond clair / sombre) et une seule couleur (C évidé). */
export const PALETTES = {
  "fond-clair": { tile: BLUE, sign: "#FFFFFF", ink: INK, soft: SOFT_ON_LIGHT, small: SMALL_ON_LIGHT },
  "fond-sombre": { tile: BLUE, sign: "#FFFFFF", ink: "#FFFFFF", soft: SOFT_ON_DARK, small: SMALL_ON_DARK },
  "une-couleur-encre": { tile: INK, sign: null, ink: INK, soft: INK, small: INK },
  "une-couleur-blanc": { tile: "#FFFFFF", sign: null, ink: "#FFFFFF", soft: "#FFFFFF", small: "#FFFFFF" },
};

let uid = 0;
/** Symbole seul, sans balise svg, dans un repère 100 × 100.
    `zoom` réduit le C (photo ronde), `shift` avance le point vers le cœur du C (0 à 1). */
export function markBody(p, { zoom = 1, radius = MARK.radius, shift = 0 } = {}) {
  const { dot } = MARK;
  const sign = (color) => {
    const body = `<path d="${MARK.c}" stroke="${color}" stroke-width="${MARK.stroke}"/><rect x="${n(dot.x - MARK.travel * shift)}" y="${dot.y}" width="${dot.size}" height="${dot.size}" rx="${dot.rx}" fill="${color}"/>`;
    return zoom === 1 ? body : `<g transform="translate(50 50) scale(${zoom}) translate(-50 -50)">${body}</g>`;
  };
  if (p.sign) return `<rect width="100" height="100" rx="${radius}" fill="${p.tile}"/>${sign(p.sign)}`;
  const id = `c${++uid}`;
  return `<mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="100" height="100"><rect width="100" height="100" fill="#fff"/>${sign("#000")}</mask><rect width="100" height="100" rx="${radius}" fill="${p.tile}" mask="url(#${id})"/>`;
}

export const iconSvg = (p = PALETTES["fond-clair"], size = 100, options) => open(size, size, "0 0 100 100", markBody(p, options));

/** Logo en ligne : icône + « creative lab ». `size` = hauteur de l'icône. */
export function lineSvg(p = PALETTES["fond-clair"], size = 100) {
  const S = 0.068; // corps 68 pour une icône de 100
  const x = 128;
  const y = 50 + 350 * S;
  const W = x + RIGHT * S + 1;
  const body = `${markBody(p)}${group(WORDMARK.creative, p.ink, x, y, S)}${group(WORDMARK.lab, p.soft, x, y, S)}`;
  return open((size * W) / 100, size, `0 0 ${n(W)} 100`, body);
}

/** Logo carré : grande icône, « creative » à sa largeur, « lab » centré. `size` = largeur. */
export function squareSvg(p = PALETTES["fond-clair"], size = 100) {
  const S = 100 / (CREATIVE_RIGHT - LEFT);
  const s = S / 2;
  const y = 109 + 714 * S;
  const y2 = y + 100 * S + 700 * s + 1;
  const H = y2 + 1;
  const small = SMALL_LAB.map(letter(MEDIUM));
  const body = `${markBody(p)}${group(WORDMARK.creative, p.ink, -LEFT * S, y, S)}${group(small, p.small, 50 - ((SMALL_LEFT + SMALL_RIGHT) / 2) * s, y2, s)}`;
  return open(size, (size * H) / 100, `0 0 100 ${n(H)}`, body);
}

/** Module TypeScript consommé par src/components/ui/Logo.tsx. */
export const geometryModule = () => `/* Fichier généré par scripts/make-assets.mjs — modifier scripts/brand-logo.mjs. */
export const LOGO_MARK = ${JSON.stringify(MARK, null, 2)} as const;

export const LOGO_WORDMARK = ${JSON.stringify(WORDMARK, null, 2)} as const;
`;
