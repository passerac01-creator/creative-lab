import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";

const MAIN_ROUTES = [
  "/",
  "/services",
  "/realisations",
  "/a-propos",
  "/contact",
  "/mentions-legales",
  "/confidentialite",
];

const PROJECT_SLUGS = [
  "bluestone",
  "design-et-koncepts",
  "ahoenouye",
  "maison-elea",
  "maison-baobab",
  "atelier-kora",
  "pilot",
  "terra-nova",
  "volt",
];

const ALL_CONTENT_ROUTES = [...MAIN_ROUTES, ...PROJECT_SLUGS.map((slug) => `/realisations/${slug}`)];

function trackConsoleErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  return errors;
}

test("toutes les pages principales répondent et ont un titre + un H1 uniques", async ({ page }) => {
  test.setTimeout(150_000);
  const errors = trackConsoleErrors(page);

  for (const route of ALL_CONTENT_ROUTES) {
    const response = await page.goto(route, { waitUntil: "domcontentloaded" });
    expect(response?.status(), `statut de ${route}`).toBe(200);
    await expect(page.locator("h1"), `un seul H1 sur ${route}`).toHaveCount(1);
    const title = await page.title();
    expect(title.length, `titre de ${route}`).toBeGreaterThan(15);
    const description = await page.locator('meta[name="description"]').getAttribute("content");
    expect(description && description.length > 60, `meta description de ${route}`).toBeTruthy();
  }

  expect(errors).toEqual([]);
});

test("page 404 personnalisée", async ({ page }) => {
  const response = await page.goto("/page-qui-nexiste-pas", { waitUntil: "networkidle" });
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("quitté");
  await expect(page.getByRole("link", { name: "Retour à l'accueil" })).toHaveAttribute("href", "/");
});

test("page d'accueil : parcours narratif, sections et CTA", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto("/", { waitUntil: "networkidle" });

  await expect(page.getByRole("heading", { level: 1 })).toContainText("Vos idées méritent plus");
  for (const id of [
    "constat",
    "expertises",
    "realisations",
    "pourquoi",
    "processus",
    "packs",
    "faq",
    "contact-cta",
  ]) {
    await expect(page.locator(`#${id}`), `section #${id}`).toHaveCount(1);
  }

  await expect(page.locator("main").getByRole("link", { name: /Démarrer mon projet/i }).first()).toHaveAttribute(
    "href",
    "/contact",
  );
  await expect(page.locator("main").getByRole("link", { name: /Explorer nos réalisations/i }).first()).toHaveAttribute(
    "href",
    "/realisations",
  );
  await expect(page.getByRole("link", { name: /Parlons de votre projet/i }).first()).toHaveAttribute(
    "href",
    "/contact",
  );

  // Titres d'eyebrow sans numéro, sans tiret ni ligne décorative : du texte seul.
  for (const [id, label] of [
    ["constat", "Le constat"],
    ["expertises", "Nos expertises"],
    ["realisations", "Réalisations"],
    ["pourquoi", "Pourquoi Creative Lab"],
    ["processus", "Notre processus"],
    ["packs", "Nos packs"],
    ["faq", "Questions fréquentes"],
    ["contact-cta", "Passons à l'action"],
  ] as const) {
    const eyebrow = page.locator(`#${id} .eyebrow`).first();
    await expect(eyebrow).toHaveText(label, { ignoreCase: true });
    expect(await eyebrow.innerText()).not.toMatch(/—|\b0\d\b/);
  }

  // Le bloc d'information (« Trois réalisations, six concepts. » + lien) a été supprimé.
  await expect(page.locator("#realisations")).not.toContainText("Trois réalisations, six concepts.");
  await expect(page.locator("#realisations").getByRole("link", { name: /Explorer toutes les réalisations/i })).toHaveCount(0);

  // 3 réalisations réelles + 6 concepts sont présents dans la galerie d'accueil.
  await expect(page.locator("#realisations .project-card")).toHaveCount(9);
  // Alternance des portraits après les 3 sites réels : Éléa (femme) → Kora (homme) → Baobab (femme)…
  const homeConceptTitles = await page
    .locator("#realisations .r3d-card__title")
    .evaluateAll((els) => els.map((el) => (el.textContent || "").trim()).slice(3));
  expect(homeConceptTitles).toEqual([
    "Maison Éléa",
    "Atelier Kora",
    "Maison Baobab",
    "Pilot",
    "Terra Nova",
    "Volt",
  ]);

  // Accueil, section Réalisations : le scroll se fige sur une carte entière
  // dans la viewport (piste collante active, pas d'overflow-hidden ancêtre),
  // puis les cartes suivantes arrivent au fil du scroll.
  const homeTrack = page.locator("#realisations .r3d-track");
  const homeTrackInfo = await homeTrack.evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      range: (el as HTMLElement).offsetHeight - window.innerHeight,
    };
  });
  await page.evaluate(({ top }) => window.scrollTo(0, top), homeTrackInfo);
  await page.waitForTimeout(450);
  const headerBox = await page.locator("header.site-header").boundingBox();
  const pinnedBox = await page.locator("#realisations .r3d-stage").boundingBox();
  expect(pinnedBox?.y ?? 0).toBeGreaterThanOrEqual((headerBox?.height ?? 0) - 2);
  expect((pinnedBox?.y ?? 0) + (pinnedBox?.height ?? 0)).toBeLessThanOrEqual(902);
  // Plus loin dans la séquence (temps de pause sur la 2e carte), la scène
  // reste figée en haut de la viewport et la 2e carte est active.
  const homeHold = 0.3 / 9;
  const homeMove = 0.7 / 8;
  const homeHold2 = homeHold + homeMove + homeHold * 0.5;
  await page.evaluate(
    ({ top, range, p }) => window.scrollTo(0, top + range * p),
    { ...homeTrackInfo, p: homeHold2 },
  );
  await page.waitForTimeout(450);
  const pinnedTop = await page
    .locator("#realisations .r3d-pin")
    .evaluate((el) => Math.round(el.getBoundingClientRect().top));
  expect(Math.abs(pinnedTop)).toBeLessThanOrEqual(1);
  await expect(page.locator("#realisations .r3d-card").nth(1)).toHaveAttribute(
    "aria-hidden",
    "false",
  );
  await expect(page.locator("#realisations .r3d-bar__step")).toHaveText("02 / 09");
  expect(errors).toEqual([]);
});

test("accueil : badge du héros retiré et trois packs après les cinq étapes", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/", { waitUntil: "networkidle" });

  // Le bloc « Studio de création digitale | Web · Applications · Motion · Design » du héros a disparu.
  await expect(page.locator(".hero").getByText("Studio de création digitale")).toHaveCount(0);
  await expect(page.locator(".hero").getByText("Web · Applications · Motion · Design")).toHaveCount(0);
  await expect(page.locator(".hero").getByRole("link", { name: /Démarrer mon projet/i })).toBeVisible();

  // La section Packs se place juste après le processus en cinq étapes, avant la FAQ.
  const order = await page
    .locator("main section[id]")
    .evaluateAll((sections) => sections.map((section) => section.id));
  expect(order.indexOf("packs")).toBeGreaterThan(order.indexOf("processus"));
  expect(order.indexOf("faq")).toBeGreaterThan(order.indexOf("packs"));

  const cards = page.locator("#packs .pack-card");
  await expect(cards).toHaveCount(3);
  const texts = (await cards.allInnerTexts()).map((text) => text.toLowerCase());

  // Pack 1 — identité graphique + motion design, 50 000 FCFA.
  expect(texts[0]).toContain("identité & motion");
  expect(texts[0]).toContain("50 000 fcfa");
  expect(texts[0]).toContain("identité graphique");
  expect(texts[0]).toContain("logo & déclinaisons");
  expect(texts[0]).toContain("motion design");
  expect(texts[0]).toContain("vidéo motion présentant votre activité");
  expect(texts[0]).not.toMatch(/à partir de/);

  // Pack 2 — site web : tous les types de sites, prestations jusqu'au SEO, domaine + hébergement + motion.
  expect(texts[1]).toContain("site web & visibilité");
  expect(texts[1]).toMatch(/à partir de\s+70 000 fcfa/);
  for (const kind of [
    "Site vitrine",
    "Institutionnel",
    "E-commerce",
    "Landing page",
    "Portfolio",
    "Site événementiel",
    "Blog & média",
    "Réservation",
    "Multilingue",
    "Refonte",
  ]) {
    expect(texts[1], `type de site ${kind}`).toContain(kind.toLowerCase());
  }
  for (const item of [
    "Design UI/UX",
    "développement responsive",
    "SEO",
    "mots-clés",
    "référencement local",
    "Analytics",
    "Nom de domaine + hébergement inclus",
    "Vidéo motion design présentant vos services",
  ]) {
    expect(texts[1], `prestation ${item}`).toContain(item.toLowerCase());
  }

  // Pack 3 — SaaS / solution digitale + motion design : pas de prix affiché, on en discute.
  expect(texts[2]).toContain("saas & solution digitale");
  expect(texts[2]).toContain("discutons-en");
  expect(texts[2]).toContain("discuter avec nous");
  expect(texts[2]).not.toContain("150 000");
  expect(texts[2]).not.toContain("à partir de");
  expect(texts[2]).toContain("saas ou application métier sur mesure");
  expect(texts[2]).toContain("solution digitale");
  expect(texts[2]).toContain("vidéo motion présentant votre produit ou service");

  // Les trois boutons mènent au formulaire avec le bon type de projet pré-rempli.
  const ctas = cards.getByRole("link", { name: /Demander ce pack/i });
  await expect(ctas).toHaveCount(2);
  await expect(ctas.nth(0)).toHaveAttribute("href", "/contact?type=design-identite");
  await expect(ctas.nth(1)).toHaveAttribute("href", "/contact?type=site-web");
  const saasCta = cards.getByRole("link", { name: /Discuter avec nous/i });
  await expect(saasCta).toHaveCount(1);
  await expect(saasCta).toHaveAttribute("href", "/contact?type=application");

  await saasCta.click();
  await expect(page).toHaveURL(/\/contact\?type=application$/);
  await expect(page.locator("#contact-project-type")).toHaveValue("application");
  const budgetLabels = await page.locator("#contact-budget option").allInnerTexts();
  expect(budgetLabels.join(" | ")).toContain("70 000 – 150 000 FCFA");
  expect(budgetLabels.join(" | ")).toContain("Plus de 500 000 FCFA");
});

test("accueil : accordéon des expertises accessible et contextuel", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#expertises").scrollIntoViewIfNeeded();

  const webTrigger = page.locator("#expertise-trigger-creation-web");
  const appsTrigger = page.locator("#expertise-trigger-applications");
  await expect(webTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(appsTrigger).toHaveAttribute("aria-expanded", "false");

  await appsTrigger.click();
  await expect(appsTrigger).toHaveAttribute("aria-expanded", "true");
  await expect(webTrigger).toHaveAttribute("aria-expanded", "false");

  const appsPanel = page.locator("#expertise-panel-applications");
  await expect(appsPanel).toHaveAttribute("aria-hidden", "false");
  await expect(appsPanel.getByRole("link", { name: "Discuter d'une application" })).toHaveAttribute(
    "href",
    "/contact?type=application",
  );
  await expect(appsPanel.getByText("Logiciels métiers")).toBeVisible();

  // Le visuel de droite suit l'expertise active.
  await expect(page.locator(".service-stage--apps").last()).toHaveAttribute(
    "aria-label",
    /tableau de bord/i,
  );

  for (const id of ["motion", "design"]) {
    await page.locator(`#expertise-trigger-${id}`).click();
    await expect(page.locator(`#expertise-trigger-${id}`)).toHaveAttribute("aria-expanded", "true");
  }
  await expect(page.locator("#expertise-trigger-design")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#expertise-trigger-design")).toHaveAttribute("aria-expanded", "true");
});

test("FAQ : une seule réponse ouverte à la fois, contenu lisible", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  await page.locator("#faq").scrollIntoViewIfNeeded();

  const first = page.locator("#faq-button-0");
  const second = page.locator("#faq-button-1");
  await expect(first).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#faq-panel-0")).toHaveAttribute("aria-hidden", "false");
  await expect(page.locator("#faq-panel-1")).toHaveAttribute("aria-hidden", "true");

  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "true");
  await expect(first).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#faq-panel-1")).toHaveAttribute("aria-hidden", "false");
  await expect(page.locator("#faq-panel-1")).toContainText("calendrier précis");

  await second.click();
  await expect(second).toHaveAttribute("aria-expanded", "false");
  await expect(page.locator("#faq-panel-1")).toHaveAttribute("aria-hidden", "true");
});

test("réalisations : filtres, compteur et cartes (3 réelles + 6 concepts)", async ({ page }) => {
  await page.goto("/realisations", { waitUntil: "networkidle" });
  const cards = page.locator(".project-card");
  await expect(cards).toHaveCount(9);
  await expect(page.locator(".project-card h3")).toHaveText([
    "BlueStone Company Ltd",
    "Design et Koncepts",
    "Ahoénouyé",
    "Maison Éléa",
    "Atelier Kora",
    "Maison Baobab",
    "Pilot",
    "Terra Nova",
    "Volt",
  ]);
  await expect(page.locator(".r3d-badge--concept").first()).toHaveText("Projet");

  const group = page.getByRole("group", { name: /Filtrer les réalisations/i });
  await group.getByRole("button", { name: /Sites web/i }).click();
  await expect(cards).toHaveCount(6);
  await expect(page.getByText("6 projets affichés")).toBeVisible();
  await expect(group.getByRole("button", { name: /Sites web/i })).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator(".project-card h3")).toHaveText([
    "BlueStone Company Ltd",
    "Design et Koncepts",
    "Ahoénouyé",
    "Maison Éléa",
    "Atelier Kora",
    "Maison Baobab",
  ]);

  await group.getByRole("button", { name: /Applications/i }).click();
  await expect(cards).toHaveCount(2);
  await expect(page.locator(".project-card h3")).toHaveText(["Pilot", "Terra Nova"]);

  await group.getByRole("button", { name: /Motion design/i }).click();
  await expect(cards).toHaveCount(1);
  await expect(page.locator(".project-card h3")).toHaveText(["Volt"]);

  await group.getByRole("button", { name: /Tous les projets/i }).click();
  await expect(cards).toHaveCount(9);
  await expect(page.getByText("9 projets affichés")).toBeVisible();

  // La première carte mène à la fiche de la réalisation réelle BlueStone.
  await page.locator(".project-card a").first().click();
  await expect(page).toHaveURL(/\/realisations\/bluestone$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("BlueStone Company Ltd");
  for (const heading of ["Le contexte", "L'objectif", "La solution", "L'aperçu"]) {
    await expect(page.getByRole("heading", { name: new RegExp(heading, "i") })).toBeVisible();
  }
  await expect(page.getByText("Projet fictif.")).toHaveCount(0);
  await expect(page.getByRole("link", { name: /Voir le site en ligne/i })).toHaveAttribute(
    "href",
    "https://bluestonecorp.ca/",
  );
  await expect(page.getByText("Projet réalisé").first()).toBeVisible();

  // Une fiche concept conserve l'encart de transparence.
  await page.goto("/realisations/maison-elea", { waitUntil: "networkidle" });
  await expect(page.getByText("Projet fictif.").first()).toBeVisible();
});

test("images Flow : portraits détourés du héros, ampoule animée et images générées du portfolio", async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto("/", { waitUntil: "networkidle" });

  // Le héros ne contient QUE les trois portraits détourés + l'ampoule :
  // aucune capture de site, d'application, de lecteur vidéo, ni boule/orbe.
  await expect(page.locator(".hero-stage img")).toHaveCount(3);
  await expect(page.locator(".hero-stage video, .hero-stage .hs-window, .hero-stage .mock-frame")).toHaveCount(0);
  await expect(page.locator(".hero-stage .hs-orb, .hero-stage .hs-ring, .hero-stage .hs-orb-wrap")).toHaveCount(0);

  // Trois portraits détourés (WebP transparents) chargés dans la scène héros.
  const portraits = page.locator(".hero-stage .hero-person img");
  await expect(portraits).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    await expect
      .poll(async () => portraits.nth(i).evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
      .toBe(true);
    expect(decodeURIComponent((await portraits.nth(i).getAttribute("src")) || "")).toContain("/images/people/cutout-");
  }

  // Ampoule « idée » : présente uniquement dans le héros (section Idée → produit supprimée).
  await expect(page.locator(".hero-stage .idea-bulb")).toHaveCount(1);
  await expect(page.locator(".idea-bulb")).toHaveCount(1);
  await expect(page.locator(".hero-stage .idea-bulb")).toHaveClass(/is-lit/);
  await expect(page.getByText("Idée en lumière")).toHaveCount(0);
  // Plus de cercle blanc derrière l'ampoule : le disque est transparent, sans ombre ni bordure.
  const bulbDisc = await page.locator(".hero-stage .idea-bulb__disc").evaluate((el) => {
    const styles = getComputedStyle(el);
    return {
      background: styles.backgroundColor,
      shadow: styles.boxShadow,
      border: styles.borderTopWidth,
    };
  });
  expect(bulbDisc.background).toBe("rgba(0, 0, 0, 0)");
  expect(bulbDisc.shadow).toBe("none");
  expect(bulbDisc.border).toBe("0px");

  // Les portraits réagissent au scroll : parallaxe et surtout translation en X
  // contrariée (l'artisan part à gauche, la directrice et l'ampoule à droite).
  const host = page.locator(".hero-person--host");
  const tx = (selector: string) =>
    page.locator(selector).evaluate((el) => {
      const matrix = new DOMMatrixReadOnly(getComputedStyle(el).transform);
      return matrix.m41;
    });
  const before = await host.evaluate((el) => getComputedStyle(el).transform);
  await page.evaluate(() => window.scrollTo(0, 360));
  await page.waitForTimeout(450);
  const after = await host.evaluate((el) => getComputedStyle(el).transform);
  expect(after).not.toBe(before);
  await expect.poll(async () => tx(".hero-person--host"), { timeout: 5000 }).toBeGreaterThan(5);
  await expect.poll(async () => tx(".hero-person--artisan"), { timeout: 5000 }).toBeLessThan(-5);
  await expect.poll(async () => tx(".hero-person--agri"), { timeout: 5000 }).toBeGreaterThan(5);
  await expect.poll(async () => tx(".hero-stage__bulb"), { timeout: 5000 }).toBeGreaterThan(8);

  // Les fonds photographiques dérivent horizontalement au scroll (CSS view timeline).
  const supportsViewTimeline = await page.evaluate(() => CSS.supports("animation-timeline: view()"));
  if (supportsViewTimeline) {
    const drift = await page
      .locator("#constat .section-backdrop__img")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(drift).toBe("backdrop-x-drift");
  }

  // Fonds de sections photographiques présents (opacité faible côté CSS).
  await expect(page.locator("#constat .section-backdrop img")).toHaveCount(1);
  await expect(page.locator("#contact-cta .section-backdrop img")).toHaveCount(1);

  // Services & comparateur : les anciennes captures d'interface sont remplacées
  // par des sites vivants avec photos d'humains (aucun .mock résiduel).
  await page.goto("/services", { waitUntil: "networkidle" });
  await expect(page.locator(".service-stage .mini-site")).toHaveCount(4);
  await expect(page.locator(".service-stage .mock").first()).toHaveCount(0);
  const miniSrcs = await page.locator(".service-stage .mini-site img").evaluateAll((imgs) =>
    imgs.map((img) => decodeURIComponent((img as HTMLImageElement).currentSrc || (img as HTMLImageElement).src)),
  );
  for (const expected of ["maison-elea-hero", "pilot-hero", "volt-hero", "atelier-kora-hero"]) {
    expect(miniSrcs.some((src) => src.includes(expected)), `mini-site ${expected}`).toBe(true);
  }
  // La section Idée → produit (comparateur et mini-site) a été supprimée de l'accueil.
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("#idee-produit, .idea-compare, .ic-window")).toHaveCount(0);

  // Portfolio : flux « Volet 3D » intégré (une carte à la fois, largeur du
  // bloc de texte, 4 coins arrondis, cartes opaques et ombre portée).
  await page.goto("/realisations", { waitUntil: "networkidle" });
  const flowCards = page.locator(".r3d-card");
  await expect(flowCards).toHaveCount(9);
  await expect(page.locator(".r3d-card img").first()).toHaveCount(0);
  const videos = page.locator(".r3d-card video");
  await expect(videos).toHaveCount(9);
  const posters = await videos.evaluateAll((els) =>
    els.map((el) => decodeURIComponent((el as HTMLVideoElement).poster || "")),
  );
  for (const slug of [
    "bluestone",
    "design-et-koncepts",
    "ahoenouye",
    "maison-elea",
    "maison-baobab",
    "atelier-kora",
    "pilot",
    "terra-nova",
    "volt",
  ]) {
    expect(posters.some((poster) => poster.includes(`/previews/${slug}-poster.jpg`))).toBe(true);
    await expect(page.locator(`.r3d-card video source[src="/previews/${slug}.mp4"]`)).toHaveCount(1);
  }

  // La scène a la largeur exacte du bloc de texte (container-lab) et non le plein viewport.
  const stage = page.locator(".r3d-stage");
  const stageBox = await stage.boundingBox();
  const textBlockWidth = await page.locator(".container-lab").first().evaluate((el) => {
    const styles = getComputedStyle(el);
    return el.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
  });
  expect(stageBox?.width ?? 0).toBeGreaterThan(1000);
  expect(stageBox?.width ?? 0).toBeLessThan(1450);
  expect(Math.abs((stageBox?.width ?? 0) - textBlockWidth)).toBeLessThan(2.5);
  const stageRadii = await stage.evaluate((el) => {
    const styles = getComputedStyle(el);
    return [
      styles.borderTopLeftRadius,
      styles.borderTopRightRadius,
      styles.borderBottomLeftRadius,
      styles.borderBottomRightRadius,
    ].map((value) => parseFloat(value));
  });
  for (const radius of stageRadii) expect(radius).toBeGreaterThan(10);

  // Style de carte : badges sur l'image, flèche bleue, textes dans le pied de carte.
  await expect(page.locator(".r3d-badge--concept")).toHaveCount(9);
  await expect(page.locator(".r3d-badge--index")).toHaveCount(9);
  await expect(page.locator(".r3d-card__arrow")).toHaveCount(9);
  await expect(page.locator(".r3d-card__title").first()).toHaveText("BlueStone Company Ltd");
  await expect(page.locator(".r3d-badge--concept").first()).toHaveText("Projet");
  await expect(page.locator(".r3d-card__side").first()).toContainText("Projet");
  await expect(page.locator(".r3d-pin")).toHaveCSS("position", "sticky");
  // Aucun fondu bas de l'image vers le corps de carte : seul le voile haut des badges reste.
  const mediaOverlay = await page
    .locator(".r3d-card__media")
    .first()
    .evaluate((el) => getComputedStyle(el, "::after").backgroundImage);
  expect((mediaOverlay.match(/linear-gradient/g) ?? []).length).toBe(1);

  // Une seule carte est active par défaut.
  await expect(flowCards.first()).toHaveAttribute("aria-hidden", "false");
  await expect(flowCards.nth(1)).toHaveAttribute("aria-hidden", "true");

  const trackInfo = await page.locator(".r3d-track").evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      range: (el as HTMLElement).offsetHeight - window.innerHeight,
    };
  });
  await page.evaluate(({ top }) => window.scrollTo(0, top), trackInfo);
  await page.waitForTimeout(450);

  // Au survol, la vidéo joue et défile ; à la sortie, elle s'arrête et revient au début.
  const firstCard = flowCards.first();
  const firstVideo = videos.first();
  await expect(firstVideo).toHaveJSProperty("paused", true);
  await firstCard.hover({ position: { x: 360, y: 160 } });
  await expect
    .poll(async () => firstVideo.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0.05), {
      timeout: 10_000,
    })
    .toBe(true);
  await page.mouse.move(10, 10);
  await expect
    .poll(async () =>
      firstVideo.evaluate((v: HTMLVideoElement) => v.paused && Math.abs(v.currentTime) < 0.05),
    )
    .toBe(true);
  await expect
    .poll(async () =>
      firstVideo.evaluate(
        (v: HTMLVideoElement) =>
          new Promise<boolean>((resolve) => {
            if (v.readyState >= 1) resolve(v.duration > 6);
            else {
              v.addEventListener("loadedmetadata", () => resolve(v.duration > 6), { once: true });
              v.load();
            }
          }),
      ),
    )
    .toBe(true);

  // Timeline pour 9 cartes : part de pause 0,3/9, part de transition 0,7/8.
  const portfolioHold = 0.3 / 9;
  const portfolioMove = 0.7 / 8;
  const portfolioMid = portfolioHold + portfolioMove * 0.5;
  const portfolioHold2 = portfolioHold + portfolioMove + portfolioHold * 0.5;

  // Au scroll (milieu de la 1re transition) : la carte suivante monte
  // en Volet 3D, les deux cartes restent 100 % opaques, coins arrondis et ombre.
  await page.evaluate(
    ({ top, range, p }) => window.scrollTo(0, top + range * p),
    { ...trackInfo, p: portfolioMid },
  );
  await page.waitForTimeout(450);
  const midStates = await flowCards.evaluateAll((els) =>
    els.slice(0, 2).map((el) => {
      const styles = getComputedStyle(el);
      return {
        opacity: styles.opacity,
        transform: styles.transform,
        radius: styles.borderRadius,
        shadow: styles.boxShadow,
      };
    }),
  );
  expect(midStates.map((state) => state.opacity)).toEqual(["1", "1"]);
  expect(midStates[0].transform).not.toContain("matrix(1, 0, 0, 1, 0, 0)");
  expect(midStates[1].transform).toMatch(/matrix(3d)?\(/);
  expect(midStates[1].transform).not.toContain("matrix(1, 0, 0, 1, 0, 0)");
  expect(parseFloat(midStates[0].radius)).toBeGreaterThan(2);
  expect(parseFloat(midStates[1].radius)).toBeGreaterThan(2);
  expect(midStates[0].shadow).toContain("rgb");
  expect(midStates[1].shadow).toContain("rgb");

  // Au temps de pause suivant : la 2e carte est seule active,
  // la 1re reste opaque derrière et a reculé (échelle 0,94).
  await page.evaluate(
    ({ top, range, p }) => window.scrollTo(0, top + range * p),
    { ...trackInfo, p: portfolioHold2 },
  );
  await page.waitForTimeout(450);
  await expect(flowCards.nth(0)).toHaveAttribute("aria-hidden", "true");
  await expect(flowCards.nth(1)).toHaveAttribute("aria-hidden", "false");
  await expect(flowCards.nth(1)).not.toHaveAttribute("inert", "");
  const heldStates = await flowCards.evaluateAll((els) =>
    els.slice(0, 2).map((el) => ({
      opacity: getComputedStyle(el).opacity,
      transform: getComputedStyle(el).transform,
    })),
  );
  expect(heldStates[0].opacity).toBe("1");
  expect(heldStates[1].opacity).toBe("1");
  expect(heldStates[0].transform).toContain("matrix(0.94,");
  expect(heldStates[1].transform).toBe("matrix(1, 0, 0, 1, 0, 0)");

  // Fiche projet : héros photo + lecteur vidéo plein cadre en lecture automatique.
  await page.goto("/realisations/maison-baobab", { waitUntil: "networkidle" });
  await expect(page.locator(".project-hero--photo")).toBeVisible();
  const heroImg = page.locator(".project-hero__media img");
  await expect
    .poll(async () => heroImg.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0))
    .toBe(true);
  await expect(page.getByText(/générés par IA pour ce concept/i).first()).toBeVisible();
  await expect(page.getByRole("heading", { name: /^L'aperçu$/i })).toBeVisible();
  const previewFrame = page.locator(".project-preview-frame");
  await expect(previewFrame).toBeVisible();
  expect((await previewFrame.boundingBox())?.width ?? 0).toBeGreaterThan(1050);
  await previewFrame.scrollIntoViewIfNeeded();
  const previewVideo = page.locator(".project-preview-frame video");
  await expect(previewVideo).toHaveAttribute("poster", "/previews/maison-baobab-poster.jpg");
  await expect(page.locator('.project-preview-frame video source[src="/previews/maison-baobab.mp4"]')).toHaveCount(1);
  await expect
    .poll(async () => previewVideo.evaluate((v: HTMLVideoElement) => !v.paused && v.currentTime > 0.05), {
      timeout: 10_000,
    })
    .toBe(true);

  // En-tête en verre dès le haut de page sur un héros photo, dans les deux thèmes.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(250);
  for (const theme of ["light", "dark"] as const) {
    await page.evaluate((value) => {
      localStorage.setItem("creative-lab-theme", value);
      document.documentElement.dataset.theme = value;
    }, theme);
    await page.waitForTimeout(200);
    await expect(page.locator("header.site-header")).toHaveCSS("backdrop-filter", /blur\(/);
    const alpha = await page.locator("header.site-header").evaluate((el) => {
      const bg = getComputedStyle(el).backgroundColor;
      const parts = bg.match(/[\d.]+/g);
      return parts && parts.length >= 4 ? Number(parts[3]) : 1;
    });
    expect(alpha).toBeGreaterThan(0.4);
  }
});

test("formulaire de contact : validation, pré-remplissage et envoi réussi", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto("/contact?type=motion-video", { waitUntil: "networkidle" });

  const projectType = page.locator("#contact-project-type");
  await expect(projectType).toHaveValue("motion-video");

  // 1) Validation côté client : rien n'est envoyé, les erreurs s'affichent.
  await page.getByRole("button", { name: /Envoyer ma demande/i }).click();
  await expect(page.locator("#contact-name-error")).toBeVisible();
  await expect(page.locator("#contact-email-error")).toBeVisible();
  await expect(page.locator("#contact-message-error")).toBeVisible();
  await expect(page.locator("#contact-consent-error")).toBeVisible();
  await expect(page.locator("#contact-name")).toBeFocused();
  await expect(page.locator("#contact-name")).toHaveAttribute("aria-invalid", "true");

  // 2) Saisie valide.
  const stamp = Date.now();
  const email = `test.audit.${stamp}@example.com`;
  await page.locator("#contact-name").fill("Awa Mensah");
  await page.locator("#contact-email").fill(email);
  await page.locator("#contact-company").fill("Atelier Test");
  await page.locator("#contact-budget").selectOption("70000-150000");
  await page.locator("#contact-message").fill(
    "Bonjour, nous souhaitons un film motion design pour le lancement de notre nouvelle collection. Pouvez-vous nous accompagner ?",
  );
  await page.locator("#contact-consent").check();
  await expect(page.locator("#contact-name-error")).toHaveCount(0);

  await page.getByRole("button", { name: /Envoyer ma demande/i }).click();
  await expect(page.getByRole("heading", { name: /Message bien reçu/i })).toBeVisible({ timeout: 15_000 });
  await expect(page.getByText(/Demande enregistrée — CL-/)).toBeVisible();
  await expect(page.getByText(email)).toBeVisible();

  const referenceText = await page.getByText(/Demande enregistrée — CL-/).innerText();
  const reference = referenceText.split("—")[1]?.trim() ?? "";

  // 3) La demande a bien été enregistrée côté serveur (sans fournisseur configuré).
  const dataFile = path.join(process.cwd(), ".data", "contact-submissions.jsonl");
  expect(fs.existsSync(dataFile), "fichier des demandes créé").toBeTruthy();
  const lines = fs.readFileSync(dataFile, "utf8").trim().split("\n");
  const record = lines
    .map((line) => JSON.parse(line) as Record<string, string | boolean>)
    .find((entry) => entry.reference === reference);
  expect(record).toBeTruthy();
  expect(record?.email).toBe(email);
  expect(record?.projectType).toBe("motion-video");
  expect(record?.budget).toBe("70000-150000");
  expect(record?.website).toBeUndefined();

  // 4) Le bouton « Envoyer une autre demande » réinitialise le formulaire.
  await page.getByRole("button", { name: /Envoyer une autre demande/i }).click();
  await expect(page.locator("#contact-name")).toHaveValue("");
  await expect(page.locator("#contact-project-type")).toHaveValue("motion-video");
  expect(errors).toEqual([]);
});

test("API contact : validation serveur, honeypot et limitation", async ({ request }) => {
  const uniqueIp = `203.0.113.${Math.floor(Math.random() * 200) + 1}`;
  const headers = { "x-forwarded-for": uniqueIp };

  const invalid = await request.post("/api/contact", {
    headers,
    data: { name: "A", email: "pas-un-email", projectType: "site-web", budget: "a-definir", message: "court", consent: false },
  });
  expect(invalid.status()).toBe(422);
  const invalidBody = await invalid.json();
  expect(invalidBody.ok).toBe(false);
  expect(invalidBody.errors.email).toBeTruthy();
  expect(invalidBody.errors.message).toBeTruthy();
  expect(invalidBody.errors.consent).toBeTruthy();

  const honeypot = await request.post("/api/contact", {
    headers,
    data: {
      name: "Robot Curieux",
      email: "robot@example.com",
      projectType: "site-web",
      budget: "a-definir",
      message: "Ceci est un message suffisamment long pour passer la validation.",
      consent: true,
      website: "https://spam.example",
    },
  });
  expect(honeypot.status()).toBe(200);
  const honeypotBody = await honeypot.json();
  expect(honeypotBody.ok).toBe(true);
  expect(honeypotBody.reference).toMatch(/^CL-\d{2}[A-Z0-9]{4}$/);

  const malformed = await request.post("/api/contact", {
    headers: { ...headers, "content-type": "application/json" },
    data: Buffer.from("{ pas du json", "utf8"),
  });
  expect(malformed.status()).toBe(400);
});

test("menu mobile : ouverture, piège de focus, Échap et navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });

  const toggle = page.locator('button[aria-controls="mobile-menu"]');
  await expect(toggle).toBeVisible();
  await toggle.click();

  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await expect(toggle).toHaveAttribute("aria-expanded", "true");
  await expect(menu.getByRole("link", { name: /Services/i })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("hidden");

  // Focus placé dans le menu, puis Échap referme et restaure le focus.
  await expect
    .poll(async () => menu.evaluate((element) => element.contains(document.activeElement)))
    .toBe(true);
  await page.keyboard.press("Escape");
  await expect(menu).toHaveCount(0);
  await expect(toggle).toHaveAttribute("aria-expanded", "false");
  await expect(toggle).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe("");

  // Navigation depuis le menu.
  await toggle.click();
  await page.locator("#mobile-menu").getByRole("link", { name: /Services/i }).click();
  await expect(page).toHaveURL(/\/services$/);
  await expect(page.locator("#mobile-menu")).toHaveCount(0);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Des idées claires");
});

test("mobile : aucun débordement horizontal sur les pages clés", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  for (const route of ["/", "/services", "/realisations", "/a-propos", "/contact", "/realisations/pilot"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(
      overflow.scrollWidth,
      `débordement horizontal sur ${route} (${overflow.scrollWidth} > ${overflow.innerWidth})`,
    ).toBeLessThanOrEqual(overflow.innerWidth + 1);
  }
});

test("tablette : mise en page sans débordement", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  for (const route of ["/", "/services", "/realisations", "/contact", "/realisations/maison-elea"]) {
    await page.goto(route, { waitUntil: "networkidle" });
    const overflow = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(overflow.scrollWidth, `débordement tablette sur ${route}`).toBeLessThanOrEqual(overflow.innerWidth + 1);
  }
});

test("préférence « réduire les animations » respectée et sans erreur d'hydratation", async ({ browser }) => {
  const context = await browser.newContext({
    baseURL: "http://127.0.0.1:3210",
    viewport: { width: 1440, height: 900 },
    reducedMotion: "reduce",
  });
  const page = await context.newPage();
  const errors = trackConsoleErrors(page);
  await page.goto("/", { waitUntil: "networkidle" });
  await page.waitForTimeout(500);

  const revealState = await page.locator("#realisations [data-reveal]").first().evaluate((element) => {
    const style = getComputedStyle(element);
    return { opacity: style.opacity, transform: style.transform };
  });
  expect(revealState.opacity).toBe("1");
  // « none » ou matrice identité : aucun déplacement visuel résiduel.
  expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(revealState.transform);

  const animations = await page.evaluate(() => {
    const marquee = document.querySelector(".marquee");
    return marquee ? getComputedStyle(marquee).animationName : "missing";
  });
  expect(animations).toBe("none");
  expect(errors).toEqual([]);
  await context.close();
});

test("thème clair par défaut : bascule sombre, persistance et retour au clair", async ({ page }) => {
  await page.goto("/", { waitUntil: "networkidle" });
  // Thème clair par défaut sur tous les systèmes/appareils (aucun choix enregistré).
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect(await page.evaluate(() => localStorage.getItem("creative-lab-theme"))).toBeNull();

  const heroGlowDisplays = () =>
    page
      .locator(".hero-bg-glow, .hero-bg-glow-b, .hero-stage__glow")
      .evaluateAll((els) => els.map((el) => getComputedStyle(el).display));
  // Thème LIGHT par défaut : les halos bleus sont conservés.
  expect(await heroGlowDisplays()).toEqual(["block", "block", "block"]);

  const lightTokens = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const cta = Array.from(document.querySelectorAll("a")).find((link) =>
      /Démarrer mon projet/i.test(link.textContent || ""),
    );
    return {
      ink: root.getPropertyValue("--color-ink").trim(),
      bone: root.getPropertyValue("--color-bone").trim(),
      accent: root.getPropertyValue("--color-lime").trim(),
      bodyBg: getComputedStyle(document.body).backgroundColor,
      ctaBg: cta ? getComputedStyle(cta).backgroundColor : "",
      themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute("content") || "",
    };
  });
  expect(lightTokens.ink).toBe("#f4f8fd");
  expect(lightTokens.bone).toBe("#06152c");
  expect(lightTokens.accent).toBe("#155eef");
  expect(lightTokens.ctaBg).toBe("rgb(21, 94, 239)");
  expect(lightTokens.bodyBg).toBe("rgb(244, 248, 253)");
  expect(lightTokens.themeColor.toUpperCase()).toBe("#F4F8FD");

  // Bascule vers le thème signature sombre et mémorisation explicite.
  await page.getByRole("button", { name: "Passer au thème sombre" }).first().click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect
    .poll(async () => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
    .toBe("rgb(8, 11, 10)");
  // Thème BLACK : aucun halo bleu circulaire dans le héros.
  expect(await heroGlowDisplays()).toEqual(["none", "none", "none"]);
  expect(await page.evaluate(() => localStorage.getItem("creative-lab-theme"))).toBe("dark");

  // Persistance du choix sombre au rechargement (appliqué avant le premier rendu).
  await page.reload({ waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("button", { name: "Passer au thème clair" }).first()).toBeVisible();
  await expect
    .poll(async () => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
    .toBe("rgb(8, 11, 10)");

  // Retour au thème clair (choix explicite).
  await page.getByRole("button", { name: "Passer au thème clair" }).first().click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect
    .poll(async () => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
    .toBe("rgb(244, 248, 253)");
  expect(await heroGlowDisplays()).toEqual(["block", "block", "block"]);
  expect(await page.evaluate(() => localStorage.getItem("creative-lab-theme"))).toBe("light");
});

test("mobile : le menu propose aussi la bascule de thème", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "networkidle" });
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.locator('button[aria-controls="mobile-menu"]').click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  await menu.getByRole("button", { name: "Passer au thème sombre" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(menu.getByRole("button", { name: "Passer au thème clair" })).toBeVisible();
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(1);
});

test("tous les liens internes et ancres mènent à une cible valide", async ({ page, request }) => {
  test.setTimeout(180_000);
  const internalLinks = new Set<string>();
  for (const route of ALL_CONTENT_ROUTES) {
    await page.goto(route, { waitUntil: "domcontentloaded" });
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((elements) =>
      elements.map((element) => element.getAttribute("href") || ""),
    );
    hrefs.forEach((href) => internalLinks.add(href));
  }

  // On retire les ancres pour tester les pages uniques.
  const paths = [...new Set([...internalLinks].map((href) => href.split("#")[0]).filter(Boolean))];
  for (const path of paths) {
    if (path.startsWith("/_next")) continue;
    const response = await request.get(path);
    expect(response.status(), `lien ${path}`).toBe(200);
  }

  // Les ancres doivent exister sur leur page cible.
  const anchorChecks = [...internalLinks].filter((href) => href.includes("#") && !href.startsWith("/_next"));
  for (const href of anchorChecks) {
    const [pathname, hash] = href.split("#");
    if (!hash) continue;
    await page.goto(pathname || "/", { waitUntil: "domcontentloaded" });
    await expect(page.locator(`#${hash}`), `ancre ${href}`).toHaveCount(1);
  }
});

test("labo d'animations : 10 propositions verticales à la largeur du bloc texte, coins arrondis (référence)", async ({ page }) => {
  const errors = trackConsoleErrors(page);
  await page.goto("/apercu-animations", { waitUntil: "networkidle" });

  await expect(page.locator(".lab-demo")).toHaveCount(10);
  await expect(page.locator(".lab-nav__item")).toHaveCount(10);
  await expect(page.locator(".lab-demo .lab-stage")).toHaveCount(10);
  await expect(page.locator(".lab-demo .lab-slide")).toHaveCount(30);
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Dix façons de faire défiler");
  await expect(page.getByRole("heading", { name: "Rideau descendant" })).toBeVisible();
  // Le chrome du site est masqué sur la prévisualisation.
  await expect(page.locator(".site-header")).toBeHidden();
  await expect(page.locator(".floating-contact")).toBeHidden();

  // La scène a exactement la largeur du bloc de texte (et non 100vw),
  // avec ses quatre coins arrondis.
  const firstStage = page.locator("#demo-01 .lab-stage");
  const introBlockWidth = await page.locator(".lab-hero").evaluate((el) => {
    const styles = getComputedStyle(el);
    return (
      el.clientWidth -
      parseFloat(styles.paddingLeft) -
      parseFloat(styles.paddingRight)
    );
  });
  const stageBox = await firstStage.boundingBox();
  expect(stageBox?.width ?? 0).toBeGreaterThan(1200);
  expect(stageBox?.width ?? 0).toBeLessThan(1260);
  expect(Math.abs((stageBox?.width ?? 0) - introBlockWidth)).toBeLessThan(2.5);
  const stageRadii = await firstStage.evaluate((el) => {
    const styles = getComputedStyle(el);
    return [
      styles.borderTopLeftRadius,
      styles.borderTopRightRadius,
      styles.borderBottomLeftRadius,
      styles.borderBottomRightRadius,
    ].map((value) => parseFloat(value));
  });
  for (const radius of stageRadii) {
    expect(radius).toBeGreaterThan(10);
  }

  // Style des cartes du portfolio : badges sur l'image, flèche bleue,
  // puis catégorie / titre / accroche sous l'image (une carte par diapo).
  await expect(page.locator("#demo-01 .lab-slide__badge--concept")).toHaveCount(3);
  await expect(page.locator("#demo-01 .lab-slide__badge--index")).toHaveCount(3);
  await expect(page.locator("#demo-01 .lab-slide__arrow")).toHaveCount(3);
  await expect(page.locator("#demo-01 .lab-slide__meta")).toHaveCount(3);
  await expect(page.locator("#demo-01 .lab-slide__badge--concept").first()).toHaveText("Concept");
  await expect(page.locator("#demo-01 .lab-slide__badge--index").first()).toHaveText("04");
  await expect(page.locator("#demo-01 .lab-slide__meta").first()).toContainText("E-commerce premium");
  await expect(page.locator("#demo-01 .lab-slide__title").first()).toBeVisible();

  // Piste de scroll du premier bloc (fondu ascendant) : à 28 %, les deux
  // premières réalisations se croisent ; à 50 %, la deuxième est seule.
  const track = await page.locator("#demo-01 .lab-track").evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      range: (el as HTMLElement).offsetHeight - window.innerHeight,
    };
  });
  await page.evaluate(({ top, range }) => window.scrollTo(0, top + range * 0.28), track);
  await page.waitForTimeout(400);
  const atTransition = await page
    .locator("#demo-01 .lab-slide")
    .evaluateAll((els) => els.map((el) => Number(getComputedStyle(el).opacity)));
  expect(atTransition[0]).toBeGreaterThan(0.05);
  expect(atTransition[0]).toBeLessThan(0.95);
  expect(atTransition[1]).toBeGreaterThan(0.05);
  expect(atTransition[1]).toBeLessThan(0.95);

  await page.evaluate(({ top, range }) => window.scrollTo(0, top + range * 0.5), track);
  await page.waitForTimeout(400);
  const atHold = await page
    .locator("#demo-01 .lab-slide")
    .evaluateAll((els) => els.map((el) => Number(getComputedStyle(el).opacity)));
  expect(atHold[0]).toBeLessThan(0.05);
  expect(atHold[1]).toBeGreaterThan(0.95);
  expect(atHold[2]).toBeLessThan(0.05);

  // Le raccourci mène directement au bloc 04 (volet 3D).
  await page.locator(".lab-nav__item").nth(3).click();
  await expect(page).toHaveURL(/#demo-04$/);

  // Volet 3D corrigé : aucune transparence (opacité 1 sur les 3 cartes),
  // ombre portée présente et cartes empilées révélées une à une.
  const flipTrack = await page.locator("#demo-04 .lab-track").evaluate((el) => {
    const rect = el.getBoundingClientRect();
    return {
      top: rect.top + window.scrollY,
      range: (el as HTMLElement).offsetHeight - window.innerHeight,
    };
  });
  await page.evaluate(({ top, range }) => window.scrollTo(0, top + range * 0.72), flipTrack);
  await page.waitForTimeout(400);
  const flipState = await page.locator("#demo-04 .lab-slide").evaluateAll((els) =>
    els.map((el) => {
      const styles = getComputedStyle(el);
      return {
        opacity: styles.opacity,
        shadow: styles.boxShadow,
        transform: styles.transform,
        radii: [
          styles.borderTopLeftRadius,
          styles.borderTopRightRadius,
          styles.borderBottomLeftRadius,
          styles.borderBottomRightRadius,
        ].map((value) => parseFloat(value)),
      };
    }),
  );
  expect(flipState.map((slide) => slide.opacity)).toEqual(["1", "1", "1"]);
  for (const slide of flipState) {
    expect(slide.shadow).toContain("rgb");
    expect(slide.shadow).not.toBe("none");
    // Les 4 coins (haut gauche, haut droite, bas gauche, bas droite) sont arrondis.
    for (const radius of slide.radii) {
      expect(radius).toBeGreaterThan(2);
    }
  }
  // La carte entrante descend encore depuis le bas (translation verticale positive)
  // et la carte précédente a reculé (échelle < 1).
  expect(flipState[2].transform).toMatch(/matrix(3d)?\(/);
  expect(flipState[2].transform).not.toMatch(/matrix(3d)?\(1, 0, 0, 1, 0, 0\)/);
  expect(flipState[1].transform).not.toMatch(/matrix(3d)?\(1, 0, 0, 1, 0, 0\)/);
  expect(errors).toEqual([]);
});

test("langue : français si le navigateur est français, sinon anglais (anglais et autres langues par défaut)", async ({ browser }) => {
  test.setTimeout(150_000);

  for (const locale of ["fr-FR", "fr-CA"]) {
    const context = await browser.newContext({ locale, viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "fr");
    await expect(page.locator("html")).toHaveAttribute("data-translated", "fr");
    await expect(page.locator("html")).not.toHaveClass(/i18n-pending/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Vos idées méritent plus");
    await expect(page.locator("header.site-header")).toContainText("Réalisations");
    await expect(page).toHaveTitle(/Studio de création digitale/);
    await context.close();
  }

  for (const locale of ["en-US", "en-GB", "de-DE", "es-ES", "ja-JP"]) {
    const context = await browser.newContext({ locale, viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto("/", { waitUntil: "networkidle" });
    await page.waitForFunction(() => document.documentElement.getAttribute("data-translated") === "en");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.locator("html")).not.toHaveClass(/i18n-pending/);
    await expect(page).toHaveTitle(/Digital creative studio/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Your ideas deserve more");
    await expect(page.locator("header.site-header")).toContainText("Work");

    if (locale === "de-DE") {
      // Une langue autre que le français ou l'anglais affiche l'anglais par défaut.
      await page.goto("/realisations", { waitUntil: "networkidle" });
      await page.waitForFunction(() => document.documentElement.getAttribute("data-translated") === "en");
      await expect(page.locator(".project-card h3")).toHaveText([
        "BlueStone Company Ltd",
        "Design et Koncepts",
        "Ahoénouyé",
        "Maison Éléa",
        "Atelier Kora",
        "Maison Baobab",
        "Pilot",
        "Terra Nova",
        "Volt",
      ]);
      await page.getByRole("button", { name: "Websites" }).click();
      await expect(page.getByText("6 projects shown")).toBeVisible();

      await page.goto("/contact", { waitUntil: "networkidle" });
      await page.waitForFunction(() => document.documentElement.getAttribute("data-translated") === "en");
      await expect(page.getByRole("heading", { level: 1 })).toContainText("A project in mind?");
      const submit = page.locator('button[type="submit"]');
      await expect(submit).toContainText("Send request");
      await submit.click();
      await expect(page.locator('main [role="alert"]').first()).toContainText(
        "Please check the fields noted below",
      );
      await expect(page.getByText("Choose a project type.", { exact: true }).first()).toBeVisible();

      await page.goto("/realisations/bluestone", { waitUntil: "networkidle" });
      await page.waitForFunction(() => document.documentElement.getAttribute("data-translated") === "en");
      await expect(page.getByRole("heading", { name: "Overview", exact: true })).toBeVisible();
      await expect(page.getByRole("link", { name: /Visit the live site/ })).toHaveAttribute(
        "href",
        "https://bluestonecorp.ca/",
      );
    }
    await context.close();
  }
});

test("accessibilité automatique (WCAG 2.1 A/AA) sur les pages clés — thèmes sombre et clair", async ({ page }) => {
  test.setTimeout(540_000);
  await page.emulateMedia({ reducedMotion: "reduce" });

  const routes = [
    "/",
    "/services",
    "/realisations",
    "/a-propos",
    "/contact",
    "/realisations/bluestone",
    "/realisations/design-et-koncepts",
    "/realisations/ahoenouye",
    "/realisations/maison-elea",
    "/realisations/maison-baobab",
    "/realisations/atelier-kora",
    "/realisations/terra-nova",
    "/realisations/pilot",
  ];
  const totalViolations: string[] = [];

  const audit = async (label: string, route: string) => {
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
      .analyze();

    for (const violation of results.violations) {
      const targets = violation.nodes
        .slice(0, 4)
        .map((node) => node.target.join(" "))
        .join(" | ");
      totalViolations.push(
        `[${label} ${route}] ${violation.impact ?? "?"} ${violation.id} (${violation.nodes.length}) : ${violation.help} → ${targets}`,
      );
    }
  };

  for (const route of routes) {
    await page.goto(route, { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await audit("clair", route);

    await page.getByRole("button", { name: "Passer au thème sombre" }).first().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await audit("sombre", route);

    await page.getByRole("button", { name: "Passer au thème clair" }).first().click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  }

  expect(totalViolations, totalViolations.join("\n")).toEqual([]);
});
