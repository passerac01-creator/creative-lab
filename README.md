# CREATIVE LAB — Site officiel

Site vitrine et plateforme de conversion du studio **Creative Lab** : création web, applications & solutions digitales, motion design & vidéo, design & identité visuelle.

> **Promesse** — « Nous transformons vos idées en expériences digitales qui font grandir votre entreprise. »

Le site est une application **Next.js 16 / React 19 / TypeScript / Tailwind CSS 4 / Motion** entièrement fonctionnelle : animations au scroll, interactions accessibles, portfolio de démonstration remplaçable, formulaire de contact avec API de réception, SEO technique et **deux thèmes** — un thème signature « Digital Future » (noir profond, accent **bleu électrique**, blanc cassé) et un **thème clair** inspiré de la direction artistique bleu & blanc (fond blanc/bleu pâle, encre marine, cartes blanches, accent bleu vif). Un bouton dans l'en-tête et le menu mobile bascule de l'un à l'autre.

Le hero met en scène **uniquement trois portraits d'entrepreneurs africains détourés** (hôtellerie, artisanat, agriculture) générés avec **Flow (Google Flow / Nano Banana 3)** et une **ampoule « idée » animée qui s'allume** (SVG + CSS) — aucune capture de site ou d'application n'y figure. Les sections du site s'appuient sur des photographies réalistes générées, affichées en fond à **opacité faible avec voile dégradé** pour préserver la lisibilité.

Le portfolio réunit **3 réalisations réelles et 6 concepts de démonstration**. Les réalisations réelles — **BlueStone Company Ltd** (infrastructure, Yaoundé), **Design et Koncepts** (communication, Gabon) et **Ahoénouyé** (farines traditionnelles, Lomé) — sont filmées directement depuis leurs sites en ligne (vidéos MP4 + posters + héros + lien « Voir le site en ligne »). Chaque réalisation est présentée par une **capture vidéo** (défilement du haut jusqu'au pied de page, ou parcours des slides pour Design et Koncepts, sans son) qui se joue au survol/focus dans une **carte à la largeur du bloc de texte**, aux **quatre coins arrondis**. Sur l'accueil (section Réalisations) et sur `/realisations`, **une seule carte s'affiche à la fois** : au scroll, la suivante monte du bas en **Volet 3D** avec une ombre portée sur la précédente, qui reste opaque et recule légèrement — sans fondu. Les scènes Services sont également devenues des **mini-sites vivants avec photos d'humains**. La section « De l'idée au produit » (comparateur avant/après + ampoule) a été **supprimée de l'accueil**.

Après le processus en cinq étapes, la section **Packs (06)** propose trois offres claires en **FCFA** : **Identité & Motion** (25 000 FCFA), **Site web & Visibilité** (à partir de 50 000 FCFA, tous types de sites, prestations jusqu'au SEO, nom de domaine, hébergement et vidéo motion) et **SaaS & Solution digitale** (**sur mesure, « Discutons-en »** — pas de tarif affiché — avec vidéo motion design). Chaque pack mène au formulaire de contact avec le type de projet pré-rempli ; le CTA du pack SaaS est « Discuter avec nous ».

## Aperçus

| Accueil — thème signature (portraits + ampoule) | Accueil — thème clair |
| --- | --- |
| ![Accueil Creative Lab sombre : trois portraits détourés et ampoule allumée](docs/preview/accueil-desktop.png) | ![Accueil Creative Lab clair avec les portraits et l'ampoule](docs/preview/accueil-light.png) |

| Accueil — version anglaise automatique | Contact — version anglaise automatique |
| --- | --- |
| ![Accueil traduit en anglais : Your ideas deserve more than a simple presence online](docs/preview/accueil-en.png) | ![Formulaire de contact traduit en anglais : Tell us about your project](docs/preview/contact-en.png) |

| Réalisations — flux Volet 3D (thème clair) | Réalisations — Volet 3D en pleine transition (sombre) |
| --- | --- |
| ![Carte réelle BlueStone Company Ltd à la largeur du bloc de texte, badge Projet et index, textes sous l'image](docs/preview/realisations-light.png) | ![La carte réelle Design et Koncepts monte en Volet 3D avec ombre portée sur la précédente](docs/preview/realisations-desktop.png) |

| Services — mini-site avec personne |
| --- |
| ![Scène Création web : mini-site Maison Éléa avec sa fondatrice](docs/preview/services-light.png) |

| Packs — trois offres en FCFA (thème clair) | Packs — thème signature |
| --- | --- |
| ![Section Packs : Identité & Motion, Site web & Visibilité, SaaS & Solution digitale](docs/preview/packs-light.png) | ![Section Packs en thème sombre](docs/preview/packs-dark.png) |

| Labo d'animations — prévisualisation privée |
| --- |
| ![Démo Volet 3D : carte à la largeur du bloc texte, badges Concept et index, textes sous l'image](docs/preview/apercu-animations-carte.png) |

| Contact — thème clair | Aperçu vidéo d'une fiche (Pilot) |
| --- | --- |
| ![Formulaire de contact en thème clair](docs/preview/contact-light.png) | ![Lecteur vidéo automatique sur la fiche Pilot](docs/preview/apercu-video-pilot.png) |

| Accueil — mobile (portraits + ampoule) | Menu mobile — clair |
| --- | --- |
| ![Portraits détourés agrandis et ampoule sur le héros mobile, sans boule](docs/preview/accueil-mobile.png) | ![Menu mobile Creative Lab](docs/preview/menu-mobile.png) |

| Maison Baobab — hôtellerie (héros photo) | Atelier Kora — artisanat (héros photo) |
| --- | --- |
| ![Fiche Maison Baobab avec héros photographique](docs/preview/projet-maison-baobab.png) | ![Fiche Atelier Kora avec héros photographique](docs/preview/projet-atelier-kora.png) |

| Terra Nova — agriculture (héros photo) |
| --- |
| ![Fiche Terra Nova avec héros photographique](docs/preview/projet-terra-nova.png) |

---

## 1. Démarrage rapide

Prérequis : **Node.js 22+** et **pnpm**.

```bash
pnpm install
cp .env.example .env.local   # Windows : Copy-Item .env.example .env.local
pnpm dev                     # http://localhost:3000
```

Commandes utiles :

| Commande | Rôle |
| --- | --- |
| `pnpm dev` | Serveur de développement |
| `pnpm build` | Build de production |
| `pnpm start` | Serveur de production (après `build`) |
| `pnpm lint` | ESLint (config Next.js 16 + TypeScript) |
| `pnpm typecheck` | Vérification TypeScript |
| `pnpm test:e2e` | Tests Playwright (parcours, formulaire, accessibilité axe, mobile) |
| `node scripts/make-assets.mjs` | Régénère le logo (`src/app/icon.svg`, `src/components/ui/logo-geometry.ts`), `public/og-image.png` et `src/app/apple-icon.png` à partir de `scripts/brand-logo.mjs`, source unique du dessin |

Les tests Playwright démarrent automatiquement un serveur de production sur le port `3210` s'il n'y en a pas déjà un (`playwright.config.ts`). Ils utilisent Chrome installé sur la machine (`channel: "chrome"`).

---

## 2. Configuration (`.env.local`)

Toutes les valeurs sont optionnelles pour développer en local, mais **doivent être renseignées avant la mise en ligne**.

| Variable | Description |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL publique du site, sans slash final (ex. `https://creative-lab.studio`). Sert aux balises canonical, Open Graph, JSON-LD, `sitemap.xml` et `robots.txt`. |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Numéro WhatsApp au format international, **chiffres uniquement** (ex. `22890000000`). Dès qu'il est renseigné, les boutons WhatsApp apparaissent automatiquement (CTA final, bas de page, page Contact, widget mobile flottant). Vide = boutons masqués, aucun faux numéro n'est affiché. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | E-mail de contact affiché (footer, page Contact). Vide = masqué. |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Envoi des demandes par e-mail via [Resend](https://resend.com). |
| `CONTACT_WEBHOOK_URL` | Envoi JSON de chaque demande vers un webhook (Zapier, Make, n8n, Slack…). |
| `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID` | Envoi par un bot Telegram. Jeton donné par @BotFather ; identifiant de conversation donné par `node scripts/telegram-setup.mjs`. |
| `CONTACT_DISCORD_WEBHOOK_URL` | Envoi formaté dans un salon Discord. Ignoré dès que Telegram est configuré. |

### Réception du formulaire de contact

Le formulaire envoie un `POST` JSON vers `/api/contact` (`src/app/api/contact/route.ts`), qui :

1. limite la taille de la requête et applique une limitation de débit (6 demandes / 10 min / IP) ;
2. valide et nettoie tous les champs côté serveur (les mêmes règles existent côté client) ;
3. ignore silencieusement les robots via un champ piège invisible (`website`) ;
4. délivre la demande :
   - **Resend** si `RESEND_API_KEY` + `CONTACT_TO_EMAIL` + `CONTACT_FROM_EMAIL` sont définis ;
   - **Webhook** s'il est défini ;
   - **Telegram** si `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` sont définis, sinon **Discord** s'il est défini (Resend et webhook peuvent être actifs en même temps) ;
   - **sinon, en local uniquement** : enregistrement dans `.data/contact-submissions.jsonl` (pratique pour tester, **non durable** sur un hébergement serverless).

> ⚠️ En production, configurez au moins un fournisseur (Resend, webhook, Telegram ou Discord). Sans fournisseur, les demandes sont écrites dans `.data/`, un dossier ignoré par Git et éphémère sur la plupart des plateformes.

Le formulaire gère : validation en direct, messages d'erreur accessibles, état de chargement, écran de confirmation avec référence (`CL-XXXXXX`), réinitialisation, pré-remplissage du type de projet via l'URL (`/contact?type=site-web`, `application`, `motion-video`, `design-identite`, `plusieurs`).

---

## 3. Pages et parcours

| Page | Route | Rôle |
| --- | --- | --- |
| Accueil | `/` | Storytelling en 8 sections : Hero → Constat (01) → Expertises (02) → Réalisations (03) → Pourquoi Creative Lab (04) → Processus (05) → **Packs** (06) → FAQ (07) → CTA final (08). La section « De l'idée au produit » a été supprimée |
| Services | `/services` | Les 4 pôles détaillés (prestations, livrables, CTA contextuels), cas « besoin hybride », FAQ, CTA |
| Réalisations | `/realisations` | Portfolio de **9 projets** (3 réalisations réelles + 6 concepts) filtrable (Tous les projets 9 / Sites web 6 / Applications 2 / Motion design 1) : flux **Volet 3D** une carte à la fois (largeur du bloc de texte, 4 coins arrondis, carte suivante révélée au scroll avec ombre portée, aucune transparence ; survol = le site défile jusqu'au footer) + lien vers les sites réels (sans bloc de transparence séparé : les badges Projet/Concept et les fiches portent l'information) |
| Fiche projet | `/realisations/[slug]` | Contexte, objectif, solution, aperçu visuel, palette, typographies, mises en avant, concept suivant, CTA |
| À propos | `/a-propos` | Histoire, disciplines, convictions, engagements, ce que vous ne trouverez jamais ici, CTA |
| Contact | `/contact` | Parcours « ce qui se passe ensuite », formulaire de devis, FAQ |
| Mentions légales | `/mentions-legales` | Informations légales (à compléter avec vos données réelles) |
| Confidentialité | `/confidentialite` | Traitement des données du formulaire, droits, cookies |
| 404 | toutes routes inconnues | Page personnalisée avec retour à l'accueil |

### Interactions notables

- **Signature « blocs »** (`src/app/blocks.css`) : cases du quadrillage du héros qui s'allument sous le pointeur (`BlockGrid`), titres qui montent derrière un volet (`RevealTitle`, sans découper le texte pour préserver la traduction FR → EN), halo de bordure qui suit le pointeur (`data-spot`, `SpotlightTracker`), rideau de blocs vers les CTA en ton nuit (`BlockCurtain`, `.tone-night`), en-tête en capsule flottante au scroll. Tout est neutralisé en `prefers-reduced-motion`.
- **Logo** : C blanc et point carré arrondi dans un carré bleu `#155EEF`, « creative lab » en Space Grotesk 700 vectorisé, avec « lab » en gris (`--logo-soft`) et un « l » tiré du « t » de la police. `LogoMark`, `LogoWordmark` et `Logo` (`src/components/ui/Logo.tsx`) lisent la même géométrie. La version carrée (« creative » puis « lab » en petit, centré) sert aux profils et aux documents. Au survol, le point rejoint le centre du C.
- **Hero** : trois portraits détourés et une **ampoule suspendue à filament** qui s'allume à son entrée dans le viewport, sans libellé. L'agricultrice (à droite) est affichée en miroir. Dès 64rem, les têtes sont alignées sur la première ligne du titre et l'ampoule se loge au-dessus de l'artisan. Halos bleus : désactivés en thème sombre, conservés en thème clair. Au scroll, les plans se déploient horizontalement ; parallaxe souris complémentaire.
- **Langue automatique (français / anglais)** : la langue est détectée **avant le premier rendu** dans `<head>` à partir de `navigator.languages[0]` (langue du navigateur / du système) : si elle commence par `fr` (français, français canadien…) le site reste en français ; pour l'anglais **et toute autre langue** (allemand, espagnol, japonais…), le site s'affiche **en anglais par défaut**. `html[lang]` et `html[data-lang]` passent à `en`, et `html.i18n-pending body { visibility: hidden }` masque le français tant que la traduction initiale n'est pas appliquée (aucun flash, aucun décalage d'hydratation). `LanguageTranslator` (`src/components/i18n/LanguageTranslator.tsx`) charge à la demande le dictionnaire FR → EN (`src/i18n/dictionary.ts`, ~1 250 entrées : interface, pages, données des 9 projets, FAQ, formulaire, erreurs, contenus légaux, titres et métadonnées) puis traduit les nœuds texte et attributs (`placeholder`, `aria-label`, `title`, `alt`, provenance, `content` des métadonnées) ; un `MutationObserver` traduit en continu les contenus dynamiques (filtres, FAQ, menu mobile, erreurs/confirmation du formulaire, navigation SPA, bascule de thème). Les noms de marque (Maison Éléa, Maison Baobab, Atelier Kora, Design et Koncepts, BlueStone Company Ltd, Ahoénouyé, Pilot, Terra Nova, Volt) sont préservés. La langue peut être changée à chaud : en cas de `languagechange`, la page se recharge dans la bonne langue. Aperçus : `docs/preview/accueil-en.png` et `contact-en.png`. **Limite** : la traduction anglaise est appliquée côté navigateur (le HTML pré-rendu reste en français avant JS ; prévoir une i18n serveur par routes si le référencement anglophone devient un enjeu).
- **Titres d'eyebrow (texte seul)** : tous les libellés de tête sont nettoyés — plus de numéro, plus de tiret, plus de petite ligne décorative (`.eyebrow-line` masquée). Accueil : « LE CONSTAT », « NOS EXPERTISES », « RÉALISATIONS », « POURQUOI CREATIVE LAB », « NOTRE PROCESSUS », « NOS PACKS », « QUESTIONS FRÉQUENTES », « PASSONS À L'ACTION ». Pages intérieures : « CE QUE NOUS FAISONS » (Services), « PORTFOLIO » (Réalisations), « LE STUDIO » (À propos), « DÉMARRONS » (Contact), « PAGE INTROUVABLE » (404), « L'APERÇU » (fiche projet).
- **Constat (`#constat`)** : titre et texte en tête, carte « L'écart à combler » collante à gauche, quatre blocs collants qui s'empilent au scroll à droite (`FrictionStack`), chacun avec une illustration animée sans texte. La section utilise `overflow-clip` : `overflow-hidden` casserait le `sticky`.
- **Pourquoi Creative Lab (`#pourquoi`)** : titre centré et grille bento de quatre cartes, une illustration animée par conviction (`WhyUsVisuals`).
- **Fonds photographiques** : photos générées en arrière-plan de sections (Constat, Pourquoi Creative Lab, CTA final, PageCta, héros de pages intérieures et sections Services), toujours à opacité faible + voile dégradé adapté au thème. Elles **dérivent horizontalement au scroll** (`translate: -2.8% → 2.8%`, `animation-timeline: view()`, `scale: 1.07`) quand le navigateur le permet ; mouvement figé en `prefers-reduced-motion`.
- **Expertises / Services** : accordéon accessible (`aria-expanded`, `aria-controls`, `inert`) ; chaque scène est un **mini-site vivant** (nav, titre, bouton, photo générée de personne) : Maison Éléa pour le web, Pilot pour les applications, Volt pour le motion, Atelier Kora pour le design. Plus aucune capture d'interface codée n'est affichée.
- **Réalisations intégrées (accueil + `/realisations`)** : le **Volet 3D (proposition 04)** est désormais en production sur la section Réalisations de l'accueil et sur la page `/realisations` (avec filtres et compteur `aria-live`). `ProjectsShowcase` affiche **une seule carte à la fois** parmi les **9 projets** (3 réels puis 6 concepts), à la **largeur exacte du bloc de texte** (`container-lab`), avec ses **4 coins arrondis**, le style carte du portfolio (badge « Projet » bleu pour les réalisations réelles, « Concept » pour les démos, numéro sur l'image, flèche bleue en bas à droite, catégorie / titre / accroche / méta dans le pied de carte) et la capture vidéo MP4 au centre (survol ou focus clavier = défilement du site jusqu'au footer, arrêt et retour à 0 à la sortie). **Au scroll**, la carte suivante monte du bas en **Volet 3D** (translation 104 % → 0, rotation X 8° → 0, 4 coins arrondis, ombre portée), la précédente **reste opaque** et recule à **0,94** avec ses 4 coins arrondis : aucune transparence, aucun fondu. Une piste collante (`100svh`, barre « Survolez… / 01 / 09 · Défilez ») et une timeline 70 % transitions / 30 % pauses donnent la même durée de transition par carte quel que soit le nombre de projets ; les cartes hors champ sont `inert` + `aria-hidden`, seule la carte courante reste interactive et focusable. En `prefers-reduced-motion`, les déplacements et le volet 3D sont remplacés par un simple fondu sans transformation. Sur `/realisations`, un filtre à un seul résultat affiche la carte en mode statique.
- **Fiches réalisations** : héros photographique plein écran pour BlueStone, Ahoénouyé et les concepts (en-tête en verre, avec dimensions d'image dédiées `heroImageWidth/Height` pour l'Open Graph) ; pour Design et Koncepts (sans photo hero), en-tête éditorial sur grille et halos bleus. Puis **lecteur vidéo plein cadre en lecture automatique** (en boucle, sans son ; poster seul en `prefers-reduced-motion`), avant le contexte, l'objectif et la solution. Les fiches réelles affichent le badge **« Réalisation »**, le statut **« Projet réalisé »**, la mention « Site en ligne — capture vidéo du défilement complet » et un bouton **« Voir le site en ligne »** (`liveUrl`, nouvel onglet) ; les fiches concepts conservent « Projet fictif », l'encart de transparence et `imageCredit`.
- **Processus** : timeline en 5 étapes avec barre de progression liée au scroll.
- **Packs** (`#packs`, juste après le processus) : trois cartes opaques (`pack-card`) en grille 3 colonnes puis empilées sur mobile, pilotées par `src/data/packs.ts` avec prix en **FCFA** — Identité & Motion (**25 000 FCFA**), Site web & Visibilité (**à partir de 50 000 FCFA** : liste de tous les types de sites en pastilles, prestations jusqu'au SEO, analytics, nom de domaine + hébergement, vidéo motion), SaaS & Solution digitale (**sur mesure, « Discutons-en »**, sans montant affiché : SaaS/application/solution digitale + vidéo motion, CTA « Discuter avec nous »). Chaque CTA mène à `/contact?type=…` avec le type de projet pré-rempli. Le formulaire de contact propose désormais des fourchettes de budget en **FCFA** alignées sur ces packs.
- **Laboratoire d'animations** (`/apercu-animations`, `noindex`, non lié dans le site) : page de prévisualisation privée conservée comme **référence** après le choix de la **04 — Volet 3D**, désormais intégrée à l'accueil et à `/realisations`. Les dix pistes restent consultables — 01 Fondu ascendant, 02 Rideau descendant, 03 Ouverture centrale, 04 Volet 3D (**cartes opaques empilées révélées une à une : aucun fondu, ombre portée sur la carte précédente, 4 coins arrondis, léger volet 3D, précédente reculée à 0,94**), 05 Pile en profondeur, 06 Parallaxe verticale, 07 Flou focal, 08 Zoom traversée, 09 Glissement élastique, 10 Révélation en cascade — chacune dans sa propre scène **à la largeur du bloc de texte** (`1320px − marges`, `78rem` max, soit 1248 px à 1440 ; pas de plein viewport), **4 coins arrondis**, une seule réalisation visible à la fois, trois réalisations enchaînées sur un scroll de 250 svh. **Style de carte identique au portfolio** : photo plein cadre dans la partie haute arrondie, badges « Concept » et numéro sur l'image, bouton flèche bleue, puis catégorie, titre et accroche sous l'image dans le pied de carte. Le labo utilise les **photos des concepts** (sans texte incrusté) pour isoler les mouvements ; la version en production utilise les **captures vidéo** des sites. Mouvement réduit : fondus simplifiés sans déplacement ; chrome du site masqué ; raccourcis vers chaque démo et retour au sommaire. Code : `src/data/portfolio-animations.ts`, `src/components/animations/PortfolioLab.tsx`, `src/app/apercu-animations/page.tsx`, `src/app/animations.css`.
- **FAQ** : accordéon accessible, réponses présentes dans le DOM.
- **En-tête** : navigation avec effet de survol, CTA permanent, **bascule de thème** (icône soleil/lune sur desktop et mobile, ligne libellée dans le menu mobile), menu mobile plein écran (piège de focus, Échap, verrouillage du scroll, fermeture à la navigation).
- **Thème clair / sombre** : **le thème clair est le défaut sur tous les systèmes et appareils** (aucune préférence système ni stockage nécessaire) ; le choix explicite est mémorisé dans `localStorage` (`creative-lab-theme`), appliqué avant le premier rendu par un script inline (aucun flash), respecté au rechargement et lors de la navigation. Seul un choix explicite « sombre » active le thème signature.
- **Widget de contact** : masqué sur desktop (le CTA d'en-tête est déjà permanent), pastille compacte sur mobile ; options WhatsApp / e-mail ajoutées automatiquement si configurées. Masqué sur `/contact`.

---

## 4. Gérer le portfolio : réalisations réelles + concepts

Tout le portfolio est piloté par **un seul fichier** : `src/data/projects.ts`. Il contient aujourd'hui **3 réalisations réelles placées en tête** puis **6 concepts de démonstration fictifs** clairement identifiés. Aucun témoignage, résultat commercial ou statistique n'est inventé :

| # | Projet | Domaine | Type / médias |
| --- | --- | --- | --- |
| 01 | **BlueStone Company Ltd** | Infrastructure & développement — Yaoundé, Cameroun | **Réel** — `previews/bluestone.mp4` + poster + `bluestone-hero.jpg` · [bluestonecorp.ca](https://bluestonecorp.ca/) |
| 02 | **Design et Koncepts** | Communication & médias — Gabon | **Réel** — `previews/design-et-koncepts.mp4` (parcours des slides) + poster · [designetkoncepts.com](https://designetkoncepts.com/) |
| 03 | **Ahoénouyé** | E-commerce alimentaire — Lomé, Togo | **Réel** — `previews/ahoenouye.mp4` + poster + `ahoenouye-hero.jpg` · [ahoenouye.com](https://ahoenouye.com/) |
| 04 | Maison Éléa | E-commerce premium | Concept — photo showroom (femme) + site filmé `previews/maison-elea.mp4` |
| 05 | Atelier Kora | Artisanat & e-commerce | Concept — photo atelier (homme) + site filmé `previews/atelier-kora.mp4` |
| 06 | Maison Baobab | Hôtellerie & réservation | Concept — photo lobby (femme) + site filmé `previews/maison-baobab.mp4` |
| 07 | Pilot | Dashboard SaaS | Concept — photo bureau + site filmé `previews/pilot.mp4` |
| 08 | Terra Nova | Agriculture & pilotage | Concept — photo champ + site filmé `previews/terra-nova.mp4` |
| 09 | Volt | Publicité motion design | Concept — photo danseur + site filmé `previews/volt.mp4` |

**Réalisations réelles** : les captures vidéo et posters ont été pris sur les sites en ligne (1440×720, 24 fps, H.264, sans son) :
- BlueStone et Ahoénouyé (défilement vertical du haut au footer) : `scripts/capture-real-previews.mjs` (Playwright + ffmpeg ; rejet de la bannière cookies / fermeture de la pop-up promotionnelle avant capture) ;
- Design et Koncepts (site fullPage à slides plein écran) : enregistrement Playwright du parcours intro → domaines d'expertise → réalisations → clients → contact, puis conversion MP4. Les héros photo réels (`bluestone-hero.jpg`, `ahoenouye-hero.jpg`) proviennent des visuels publics des sites.

Les **six concepts (04 → 09)** sont **ordonnés en alternance femme / homme** pour éviter deux portraits de femme ou d'homme consécutifs : Éléa (femme) → **Atelier Kora (homme, 05)** → Baobab (femme, 06) → Pilot (homme) → Terra Nova (femme) → Volt (homme). Ils sont illustrés par des **visuels générés par IA (Flow)** : portraits/photographies, sites de démonstration filmés. Ce sont des **illustrations fictives** : elles ne représentent aucune personne, marque ou entreprise réelle. Chaque concept porte `imageCredit` et un encart de transparence. Fichiers : `public/previews/` (9 vidéos MP4, posters, 2 héros réels, visuels produits Kora), `public/images/projects/` (héros photo et interfaces générées de référence), `public/images/people/` (portraits détourés), `public/images/backgrounds/` (fonds de sections). Les mini-sites sources des captures concepts sont générés par `scripts/make-preview-videos.mjs` (Playwright + ffmpeg).

### Méthode la plus simple (vos propres visuels)

1. Déposez vos visuels dans `public/portfolio/` (voir `public/portfolio/README.md` pour les formats conseillés) et, pour une capture animée, votre vidéo MP4 dans `public/previews/`.
2. Dans `src/data/projects.ts`, dupliquez un projet existant ou remplacez-en un.
3. Renseignez `previewVideo` (MP4), `previewPoster` (image du haut du site), `previewPosterAlt`, `heroImage`/`heroImageAlt` ; `coverImage` et `gallery` restent disponibles en secours ou pour une galerie.
4. Passez `isConcept: false`.
5. Adaptez `title`, `categoryLabel`, `filter` (`web` | `applications` | `motion`), `tagline`, `pitch`, `context`, `objective`, `solution`, `solutionPoints`, `highlights`, `services`, `palette`, `typography`.
6. La fiche `/realisations/[slug]` est générée automatiquement (SSG), avec métadonnées, fil d'Ariane, page suivante et CTA. Sans `previewVideo`, la carte et la fiche retombent sur l'image (`previewPoster` / `coverImage`) ou, à défaut, sur un visuel CSS/SVG de secours.

Le badge **« Concept »** et l'encart de transparence disparaissent automatiquement dès que `isConcept` vaut `false`. Pensez à retirer `imageCredit` et à remplacer les vidéos/posters générés par les vôtres. La vidéo de survol est muette (`muted`), sans lecture automatique dans les listes, et respecte `prefers-reduced-motion` (poster fixe).

### Champs de `Project`

| Champ | Obligatoire | Rôle |
| --- | --- | --- |
| `slug` | oui | URL de la fiche, en minuscules avec tirets |
| `index` | oui | Numéro affiché sur la carte (`01`, `02`…) |
| `title` | oui | Nom du projet |
| `categoryLabel` | oui | Type affiché (« E-commerce premium », etc.) |
| `filter` | oui | Filtre de la page Réalisations |
| `visual` | oui | Visuel de secours : `ecommerce`, `corporate`, `realestate`, `saas`, `management`, `motion`, `hospitality`, `artisan`, `agriculture` |
| `isConcept` | oui | `true` = concept de démonstration, `false` = projet réel |
| `tagline`, `pitch`, `context`, `objective`, `solution` | oui | Contenus éditoriaux (la fiche est construite autour) |
| `solutionPoints`, `highlights`, `services` | oui | Listes de la fiche |
| `palette`, `typography`, `year` | oui | Fiche projet / direction artistique |
| `previewVideo` | non (recommandé) | Capture vidéo MP4 du site, déroulée du haut jusqu'au footer au survol/focus (cartes, fiche) |
| `previewPoster`, `previewPosterAlt` | non | Image du haut du site affichée avant lecture, en repli mouvement réduit et comme `aria-label` |
| `coverImage`, `coverAlt` | non | Image de secours pour les cartes / la fiche (et éventuel aperçu de galerie) |
| `heroImage`, `heroImageAlt` | non | Photographie d'ambiance en héros plein écran de la fiche (texte clair sur voile sombre) et aperçu social |
| `heroImageWidth`, `heroImageHeight` | non | Dimensions exactes du hero pour les métadonnées Open Graph (défaut 1920×1080) |
| `liveUrl` | non | URL du site en ligne (projets réels) : bouton « Voir le site en ligne » sur la fiche |
| `imageCredit` | non | Mention de transparence (ex. visuels générés par IA) affichée dans l'encart concept et sous l'aperçu |
| `gallery` | non | Galerie d'images 16:9 pour la fiche (section « Galerie ») |

Les autres contenus se modifient dans :

- `src/data/site.ts` — nom, promesse, coordonnées, réseaux de navigation (WhatsApp / e-mail via variables d'environnement).
- `src/data/services.ts` — les 4 expertises, prestations, livrables, CTA.
- `src/data/process.ts` — processus, raisons de choisir Creative Lab, convictions, engagements.
- `src/data/packs.ts` — les trois packs (nom, accroche, prix FCFA, listes de types de sites/prestations, CTA vers `/contact?type=…`) et la note tarifaire.
- `src/data/faq.ts` — questions/réponses (le JSON-LD FAQ de l'accueil est généré à partir de cette liste).
- `src/data/contact.ts` — types de projets, fourchettes de budget en FCFA (alignées sur les packs), règles de validation.
- `src/data/faq.ts`, `src/data/projects.ts` — penser à utiliser une espace insécable avant `?`, `!`, `:` et `;`.

---

## 5. Direction artistique, thèmes & design system

### Deux thèmes, un seul système de tokens

Le thème est piloté par `data-theme="dark" | "light"` sur `<html>` (`src/components/theme/theme.ts`, `ThemeToggle.tsx`). Les tokens Tailwind (`--color-*`) changent de valeur selon le thème ; les composants n'ont pas de variante à maintenir en double.

| Rôle | Thème signature (sombre) | Thème clair (DA bleu & blanc) |
| --- | --- | --- |
| Fond de base (`ink`) | `#080B0A` | `#F4F8FD` |
| Fond alterné (`ink-2`) | `#0B100E` | `#FFFFFF` |
| Texte principal (`bone`) | `#F5F5F0` | `#06152C` |
| Texte secondaire (`sage`) | `#929A94` | `#4F6079` |
| Accent — aplats, CTA, icônes (`lime`) | `#155EEF` | `#155EEF` |
| Accent — texte sur fond sombre (`accent-ink`) | `#4D8DFF` | `#155EEF` |
| Texte sur aplat accent (`on-accent`) | `#FFFFFF` | `#FFFFFF` |
| Survol accent (`accent-hover`) | `#0B46D6` | `#0B46D6` |
| Surfaces papier (`paper` / `navy`) | `#F5F5F0` / `#08110E` | `#FFFFFF` / `#0A1B35` |

- **Bleu de l'accent** : `#155EEF` (aplats, boutons, orbes) et `#4D8DFF` (texte/icônes sur fond sombre) — la famille bleue électrique de la référence, déclinée pour rester lisible sur les deux fonds (contraste vérifié).
- **Thème clair** : fond bleu-blanc `#F4F8FD`, halos bleu pâle, titres encre marine, grands titres secondaires gris-bleu, cartes blanches à ombre douce, tuiles et pastilles bleu pâle, boutons bleu vif à texte blanc. Les sections « papier » (Pourquoi Creative Lab, cartes de convictions, carte du formulaire) restent claires dans les deux thèmes ; les visuels de projets conservent leur propre direction artistique, avec l'accent passé au bleu.
- **Noms d'utilitaires** : `bg-lime`, `text-accent-ink`, `bg-paper`, `text-navy`, etc. L'utilitaire historique `lime` désigne désormais l'accent bleu (les noms sont conservés pour ne pas casser les composants).
- **Bascule** : bouton dans l'en-tête (soleil en sombre, lune en clair) + ligne « Thème clair / Thème sombre » dans le menu mobile. Le choix est stocké dans `localStorage` et appliqué avant le premier paint par un script inline dans `<head>` ; `meta[name="theme-color"]` est mis à jour. **Sans choix enregistré, le thème clair est utilisé** (défaut universel, quel que soit le système ou l'appareil) ; le thème sombre n'est appliqué que si l'utilisateur l'a explicitement choisi. `prefers-reduced-motion` continue de neutraliser toutes les animations, indépendamment du thème.

### Typographies et visuels

- Typographies **auto-hébergées** (aucune requête Google Fonts) : `Space Grotesk` (variable), `Instrument Serif` (italique éditorial), `JetBrains Mono` (labels techniques). Fichiers dans `src/app/fonts/`, licences OFL incluses dans le même dossier.
- **Images générées par IA (Flow)** : pour les six concepts (04 → 09), six grandes photos d'ambiance avec personnes (fondatrice Maison Éléa dans son showroom, directrice Maison Baobab, artisan Atelier Kora, responsable commercial Pilot, agricultrice Terra Nova, danseur Volt), les trois portraits détourés du héros, trois fonds de sections et les interfaces métier de référence ont été générés avec **Google Flow (Nano Banana 3, 0 crédit image)**. Les portraits sources sur fond blanc ont été détourés (masque + alpha matting) puis exportés en **WebP transparent** dans `public/images/people/`. Photos et interfaces sont dans `public/images/projects/`, les fonds dans `public/images/backgrounds/`. Les trois réalisations réelles (01 → 03) utilisent leurs propres captures (`public/previews/bluestone*`, `design-et-koncepts*`, `ahoenouye*`).
- **Captures vidéo des réalisations (9)** : les 6 concepts sont des sites de démonstration complets (HTML/CSS avec photos humaines) filmés du haut au footer (`scripts/make-preview-videos.mjs`) ; les 3 réalisations réelles sont capturées sur leurs sites en ligne — BlueStone et Ahoénouyé par défilement vertical (`scripts/capture-real-previews.mjs`), Design et Koncepts par enregistrement du parcours de slides fullPage puis conversion. Toutes les vidéos sont en MP4 H.264 1440×720 24 fps, sans son, avec poster `*-poster.jpg` dans `public/previews/`.
- **Transparence** : les 6 concepts affichent un crédit `imageCredit` et un encart explicite (personnes, marques, sites et interfaces fictifs ou générés par IA, vidéos « Concept de démonstration »). Les 3 réalisations réelles portent le badge « Projet », le statut « Projet réalisé », n'ont pas d'`imageCredit` et renvoient vers leur site en ligne ; les badges « Projet » / « Concept » sur les cartes et les fiches distinguent explicitement les deux catégories (le bloc de transparence séparé de `/realisations` et le bloc d'information « Trois réalisations, six concepts. » de l'accueil `#realisations` ont été retirés à la demande).
- **Compositions HTML/CSS/SVG** : les orbes 3D, l'image Open Graph, les icônes et les mini-visuels de secours restent codés (`src/components/visuals/Mockups.tsx`, `src/app/mockups.css`). Les anciennes captures d'interface ne sont plus affichées sur le site (elles ne servent que de repli si un projet n'a ni vidéo, ni poster, ni image).
- **Mini-sites humains** : `src/components/visuals/MiniSite.tsx` (photos générées + nav, titre et bouton réels en HTML/CSS) remplace les captures dans `ServiceVisual` (accueil et page Services). Styles dans `src/app/showcase.css`. Le composant `IdeaToProduct.tsx` et son aperçu ont été supprimés.
- **Lecteur d'aperçu** : `src/components/visuals/ProjectPreviewVideo.tsx` (client). Mode `hover` : délégation `pointerenter`/`focusin` sur le bloc `[data-preview-scope]` (survol de la carte ou focus du lien), lecture depuis le début, arrêt et retour à 0 à la sortie. Mode `auto` : lecture en boucle muette quand la vidéo est visible (fiche projet). En `prefers-reduced-motion`, seule l'affiche est montrée.
- **Cartes réalisations sans fondu bas** : le dégradé de `.r3d-card__media::after` qui fondait le bas de l'image dans le corps de carte a été supprimé sur toutes les cartes (accueil + `/realisations`, tous thèmes) ; seul subsiste un voile sombre discret en haut pour la lisibilité des badges.
- **Flux Volet 3D des réalisations** : `src/components/projects/ProjectsShowcase.tsx` (client) porte la timeline (`useScroll` sur la piste, mapping 70 % transitions / 30 % pauses), la piste collante de `100svh`, la barre d'état (`01 / 09 · Défilez`), les cartes animées en DOM direct (`translate3d`, `scale`, `rotateX`, rayon des 4 coins, `opacity: 1`) et la gestion `inert` / `aria-hidden` / `pointer-events` de la carte active. Utilisé par `ProjectsExplorer.tsx` (page `/realisations`, filtres conservés, mode statique si un seul résultat) et par `FeaturedWork.tsx` (accueil). Sur l'accueil, la section `#realisations` n'a volontairement **pas d'`overflow-hidden`** (sinon `position: sticky` ne s'active pas) : la page se fige sur la première carte entièrement visible dans la viewport, puis chaque scroll fait venir la carte suivante avant de libérer la suite de la page ; vérifié par test (pin à 0, carte complète sous l'en-tête). Styles `.r3d-*` dans `src/app/showcase.css` (jetons des deux thèmes pour le corps de carte, ombre adaptée au thème clair).
- **Ampoule « idée »** : `src/components/ui/IdeaBulb.tsx` (SVG + `useInView`) s'allume à l'entrée dans le viewport ; rayons, halo et pulsation sont en CSS et se figent proprement en `prefers-reduced-motion`. **Sans disque blanc** : le cercle de fond a été retiré (fond, bordure et ombre transparents), le pictogramme est agrandi et utilise `--color-accent-ink` (bleu clair en thème sombre, bleu accent en thème clair). Utilisée uniquement dans le héros (la section « De l'idée au produit » a été supprimée).
- **Fonds de sections** : `src/components/ui/SectionBackdrop.tsx` place une photo générée en `opacity` faible (`--bd-dark` / `--bd-light`) avec voile dégradé tokenisé et un `object-position` ajustable. Le parent doit être `relative isolate overflow-hidden`. `people.css` ajoute une dérive X au scroll (`@supports (animation-timeline: view())`, keyframes `backdrop-x-drift`, `scale: 1.07`, désactivée en mouvement réduit).
- **Portraits du héros** : `src/components/visuals/HeroStage.tsx` (client) compose **uniquement** les trois portraits détourés agrandis et l'ampoule (aucune boule/orbe, aucun mockup ni capture) ; au scroll, `x` est contrarié par plan (artisan −122 px, directrice +82 px, agricultrice +144 px, ampoule +186 px), complété par `y`, rotations et échelle via `useSpring`/`useTransform` ; parallaxe souris, masque de fondu en bas des portraits, `aria-hidden` sur la scène. La scène déborde légèrement de la colonne sur desktop pour donner de l'ampleur aux personnes.
- **Héros photo des fiches** : `project.heroImage` remplit l'en-tête (`project-hero--photo`), avec voile dégradé, texte toujours clair (tokens surchargés localement) et en-tête en verre forcé sur ces pages pour rester lisible dans les deux thèmes.
- Styles : `src/app/globals.css` (tokens, base, boutons, utilitaires), `src/app/people.css` (portraits, ampoule, fonds de sections, héros photo), `src/app/showcase.css` (mini-sites, lecteur vidéo, pile de cartes, fonds opaques des cartes Packs), `src/app/sections.css` (ambiances, orbite, CTA, formulaire), `src/app/visuals.css` (scènes de service, adaptations claires), `src/app/mockups.css` (compositions de secours et palette bleue).
- Les visuels décoratifs de la scène héros sont `aria-hidden` ; les lecteurs vidéo portent un `role="img"` + `aria-label` descriptif et ne diffusent aucun son. Les conteneurs `ProjectCover` (posters) conservent un `aria-label` descriptif.

---

## 6. Accessibilité, animations et performance

- **Accessibilité** : lien d'évitement, repères sémantiques, un seul `h1` par page, focus visible (anneau bleu accent sur fond sombre, encre marine sur les surfaces papier), contrastes vérifiés dans **les deux thèmes**, formulaires avec labels, `aria-invalid`, `aria-describedby`, résumé d'erreur en `role="alert"`, FAQ/accordéons avec `aria-expanded`/`aria-controls`, piège de focus dans le menu mobile, `aria-live` sur les filtres et le succès du formulaire, bouton de thème libellé (`aria-label` explicite).
- **Animations** : `MotionConfig reducedMotion="user"` + règles CSS `@media (prefers-reduced-motion: reduce)` qui figent toutes les animations, révèlent immédiatement les contenus et neutralisent le parallaxe. Les vidéos ne se lancent pas au survol et ne s'auto-lisent pas en mouvement réduit (poster fixe) ; aucune information n'existe uniquement dans la vidéo (titre, catégorie, accroche, crédit et fiche complète restent en texte).
- **Performance** : pages statiques générées au build, polices locales préchargées, images `next/image` responsives, vidéos H.264 muettes de 1,2 à 2,1 Mo avec `preload="metadata"` et poster (les vidéos ne sont chargées qu'au survol ou à l'approche de la fiche), animations limitées à `transform`/`opacity` (hors barres de progression et accordéons), zéro bibliothèque 3D.
- **SEO** : métadonnées par page (`createMetadata`), canonical, Open Graph/Twitter (image par défaut `public/og-image.png`, et photo de héros du projet sur les fiches), JSON-LD `ProfessionalService` + `WebSite` (layout), `FAQPage` (accueil et services), `BreadcrumbList` (pages internes), `sitemap.xml`, `robots.txt`, icônes `icon.svg` et `apple-icon.png`.
- **Tests** : `tests/site.spec.ts` couvre 20 scénarios — routes, 404, sections, accordéons, filtres, formulaire + API + honeypot, **détection automatique de langue (fr-FR/fr-CA → français ; en-US/en-GB/de-DE/es-ES/ja-JP → anglais, dont états dynamiques filtres, formulaire et fiche projet)**, menu mobile, bascule et persistance du thème clair, thème dans le menu mobile, **héros sans badge ni capture ni boule (3 portraits agrandis + ampoule sans cercle blanc), halos bleus masqués en thème BLACK et conservés en LIGHT, translation X contrariée au scroll + dérive X des fonds, mini-sites humains sans mockup résiduel, flux Volet 3D intégré (9 projets : 3 réels en tête + 6 concepts ; largeur du bloc de texte = conteneur, 4 coins arrondis, une carte active, cartes opaques, ombre portée, 3D au scroll, inert/aria-hidden, lecture vidéo au survol + arrêt/retour à 0), filtres 6 web / 2 applications / 1 motion / 9 tous, fiches réelles (badge Projet/BleuStone sans « Projet fictif », lien « Voir le site en ligne ») et concepts (encart fictif), lecteur auto de la fiche, posters/MP4 des 9 projets, section Packs après les cinq étapes (3 offres, contenus, prix FCFA, CTA pré-remplis, budgets FCFA), labo d'animations conservé en référence (10 blocs, 30 diapositives, scène à la largeur du bloc texte + 4 coins arrondis, croisement au scroll, Volet 3D sans fondu avec ombre et 4 coins arrondis, raccourcis, chrome masqué)**, débordements mobile/tablette, `prefers-reduced-motion`, liens/ancres internes et audit axe-core WCAG 2.1 A/AA sur **13 pages clés** **dans les deux thèmes**.

Dernière exécution : **20/20 tests Playwright réussis**, dont l'audit axe-core (0 violation en thème sombre et en thème clair, 13 pages × 2 thèmes) et le scénario de détection de langue.

---

## 7. Avant la mise en ligne — checklist

- [ ] Renseigner `NEXT_PUBLIC_SITE_URL` avec l'URL de production.
- [ ] Configurer `NEXT_PUBLIC_WHATSAPP_NUMBER` et/ou `NEXT_PUBLIC_CONTACT_EMAIL` si souhaités.
- [ ] Configurer un fournisseur de réception du formulaire (`RESEND_*`, `CONTACT_WEBHOOK_URL`, `TELEGRAM_*` ou `CONTACT_DISCORD_WEBHOOK_URL`).
- [ ] **Compléter les mentions légales** (`src/app/mentions-legales/page.tsx`) avec la raison sociale, l'adresse, l'immatriculation, le directeur de la publication et l'hébergeur réels. Les informations présentes sont volontairement génériques et ne constituent pas un avis juridique.
- [ ] Relire la politique de confidentialité (`src/app/confidentialite/page.tsx`) et l'adapter à votre juridiction / autorité de protection des données.
- [ ] Ajouter vos prochaines réalisations dans `src/data/projects.ts` (en tête de liste, `isConcept: false`, `liveUrl`, vidéos `previewVideo` / posters `previewPoster`, photos `heroImage`) et remplacer progressivement les concepts générés par IA (retirer `imageCredit` le cas échéant).
- [ ] Vérifier les textes (notamment les délais de réponse annoncés : « sous 1 à 2 jours ouvrés »).
- [ ] Régénérer l'image Open Graph si vous changez le message principal : `node scripts/make-assets.mjs`.
- [ ] Relancer `pnpm lint`, `pnpm typecheck`, `pnpm build` et `pnpm test:e2e`.
- [ ] Déployer sur un hébergement compatible Next.js (Node 22+) et vérifier que la route `/api/contact` fonctionne.

---

## 8. Structure du projet

```
├─ docs/preview/                # Captures de référence (thèmes sombre + clair, desktop + mobile)
├─ public/
│  ├─ previews/                 # 9 captures vidéo MP4 (3 sites réels + 6 concepts), 9 posters, 2 héros réels, pièces Kora
│  ├─ images/
│  │  ├─ people/                # Portraits détourés WebP transparents (héros)
│  │  ├─ projects/              # Héros photo des 6 concepts + interfaces générées de référence
│  │  └─ backgrounds/           # Photographies d'ambiance pour les fonds de sections
│  ├─ og-image.png              # Image Open Graph 1200×630
│  └─ portfolio/                # Vos visuels de réalisations (voir README dédié)
├─ scripts/
│  ├─ make-assets.mjs           # Génération OG + icône Apple
│  ├─ make-preview-videos.mjs   # Mini-sites sources + captures vidéo MP4/posters des 6 concepts (Playwright + ffmpeg)
│  └─ capture-real-previews.mjs # Captures des sites réels à défilement vertical (BlueStone, Ahoénouyé) + posters
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx             # Polices, métadonnées globales, JSON-LD, header/footer
│  │  ├─ page.tsx               # Accueil
│  │  ├─ services/page.tsx
│  │  ├─ realisations/page.tsx
│  │  ├─ realisations/[slug]/page.tsx
│  │  ├─ apercu-animations/page.tsx # Labo privé : 10 transitions verticales (noindex)
│  │  ├─ a-propos/page.tsx
│  │  ├─ contact/page.tsx
│  │  ├─ mentions-legales/page.tsx
│  │  ├─ confidentialite/page.tsx
│  │  ├─ not-found.tsx
│  │  ├─ api/contact/route.ts   # Réception et validation des demandes
│  │  ├─ sitemap.ts, robots.ts, icon.svg, apple-icon.png
│  │  ├─ fonts/                 # Polices auto-hébergées + licences
│  │  ├─ globals.css, mockups.css, visuals.css, sections.css, people.css, showcase.css, animations.css
│  ├─ components/
│  │  ├─ animations/            # PortfolioLab (labo privé des 10 transitions)
│  │  ├─ layout/                # Header, Footer, FloatingContact, PageHero
│  │  ├─ home/                  # Sections de l'accueil (dont PacksSection après ProcessSection)
│  │  ├─ projects/              # ProjectsShowcase (Volet 3D), ProjectsExplorer, ProjectCard
│  │  ├─ contact/ContactForm.tsx
│  │  ├─ i18n/LanguageTranslator.tsx # Détection langue + traduction DOM (MutationObserver, dictionnaire à la demande)
│  │  ├─ sections/              # FaqSection, PageCta
│  │  ├─ theme/                 # theme.ts (store + localStorage), ThemeToggle.tsx
│  │  ├─ ui/                    # ButtonLink, Reveal, Logo, icônes, styles boutons, IdeaBulb, SectionBackdrop
│  │  ├─ visuals/               # HeroStage, IdeaBulb (ui), MiniSite, ProjectPreviewVideo, ProjectCover, ServiceVisual, Mockups (secours)
│  │  └─ Providers.tsx          # MotionConfig (reducedMotion="user")
│  ├─ data/                     # site, services, projects, process, packs, portfolio-animations, faq, contact
│  ├─ i18n/dictionary.ts        # Dictionnaire FR → EN (~1 250 entrées, surcharges de marque et libellés)
│  └─ lib/                      # utils, seo
├─ tests/site.spec.ts           # Tests Playwright + axe-core
├─ .env.example
├─ next.config.ts, tsconfig.json, eslint.config.mjs, postcss.config.mjs
└─ playwright.config.ts
```

---

## 9. Déploiement sur Vercel depuis GitHub

Le dépôt GitHub public est **https://github.com/passerac01-creator/creative-lab** (branche `main`).

**Déploiement déjà en place** : projet Vercel `edeb1/creative-lab`, connecté au dépôt GitHub, déployé en production sur **https://creative-lab-kohl.vercel.app**. `NEXT_PUBLIC_SITE_URL` est réglé sur `https://creativelabs.online` (Production et Preview). Le domaine **creativelabs.online** et le sous-domaine **www.creativelabs.online** (redirection 308 vers l'apex) sont ajoutés au projet Vercel ; il reste à saisir les enregistrements DNS chez Hostinger :

| Type | Nom | Valeur |
| --- | --- | --- |
| `A` | `@` | `216.198.79.1` |
| `A` | `@` | `64.29.17.1` |
| `CNAME` | `www` | `3d58187dfcddb86f.vercel-dns-017.com.` |

Remplacer l'ancien enregistrement A de parking Hostinger (`2.57.91.91`) et le CNAME `www → creativelabs.online`. **Option choisie : changer les nameservers** chez Hostinger (hPanel → Domaines → `creativelabs.online` → Nameservers → Use custom nameservers) pour `ns1.vercel-dns.com` et `ns2.vercel-dns.com` : Vercel gère alors automatiquement A, CNAME et HTTPS. Vérification ensuite : `pnpm dlx vercel@latest domains verify creativelabs.online` (et `www.creativelabs.online`). Le certificat HTTPS est émis automatiquement après propagation. **Le formulaire de contact n'est pas encore actif en production** : ajouter `CONTACT_DISCORD_WEBHOOK_URL` (ou Resend/webhook) dans les variables d'environnement Vercel puis redéployer.

1. Sur [vercel.com/new](https://vercel.com/new), importer le dépôt `passerac01-creator/creative-lab` (framework **Next.js** détecté, build `pnpm build`, Node 22+).
2. Dans **Settings → Environment Variables**, ajouter avant le premier déploiement de production :
   - `NEXT_PUBLIC_SITE_URL` = `https://votre-domaine.tld` (sans slash final ; les variables `NEXT_PUBLIC_*` sont intégrées au build, donc redéployer après modification) ;
   - `NEXT_PUBLIC_CONTACT_EMAIL` et éventuellement `NEXT_PUBLIC_WHATSAPP_NUMBER` (chiffres uniquement) ;
   - **réception du formulaire (obligatoire en production)** : soit `RESEND_API_KEY` + `CONTACT_TO_EMAIL` + `CONTACT_FROM_EMAIL` (domaine expéditeur vérifié chez Resend), soit `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`, soit `CONTACT_DISCORD_WEBHOOK_URL`, soit `CONTACT_WEBHOOK_URL` (Zapier / Make / n8n). Sans fournisseur, l'API tente d'écrire dans `.data/`, ce qui échoue sur le système de fichiers en lecture seule de Vercel.
3. Déployer. Vercel fournit une URL `*.vercel.app` en HTTPS ; chaque `git push` sur `main` redéploie automatiquement.
4. **Nom de domaine** : Vercel → projet → **Settings → Domains** → ajouter `votre-domaine.tld` et `www.votre-domaine.tld`. Chez le registrar, créer les enregistrements DNS indiqués par Vercel (généralement `A @ → 76.76.21.21` pour l'apex et `CNAME www → cname.vercel-dns.com` ; toujours reprendre les valeurs affichées dans le panneau Vercel). Le certificat HTTPS est généré automatiquement après propagation DNS. Mettre à jour `NEXT_PUBLIC_SITE_URL` avec ce domaine puis redéployer.
5. Sur une page WordPress, ne pas essayer d'exécuter ce projet Next.js : utiliser un lien vers le domaine, ou intégrer le site déployé avec un bloc **HTML personnalisé** `<iframe src="https://votre-domaine.tld" …>` (les iframes sont possibles sur WordPress.org ; certains forfaits WordPress.com les bloquent).

---

## 10. Notes & limites connues

- **Portfolio mixte** : les 3 premières réalisations (BlueStone Company Ltd, Design et Koncepts, Ahoénouyé) sont de vrais sites en ligne, capturés avec leurs contenus et marques (droits appartenant à leurs propriétaires respectifs). Les 6 concepts suivants (04 → 09) sont fictifs et signalés comme tels par `imageCredit` et l'encart de transparence.
- **Visuels générés par IA et vidéos** : les portraits du héros, les six héros photo des concepts et les six sites de démonstration filmés sont des contenus générés par IA (Flow) ou construits pour l'illustration ; ils ne représentent aucune personne, marque ou entreprise réelle. Les 2 héros photo réels (BlueStone, Ahoénouyé) et les 3 vidéos réelles proviennent des sites publics des clients. Toutes les vidéos sont muettes et servent uniquement d'aperçu.
- **Coordonnées** : aucun e-mail, numéro de téléphone, réseau social ou numéro d'entreprise n'a été inventé. Le formulaire de contact est le canal par défaut ; WhatsApp et e-mail s'activent par variables d'environnement.
- **Analytics** : aucun traceur ni cookie publicitaire n'est installé. Si vous ajoutez un outil de mesure, mettez à jour la politique de confidentialité et prévoyez un mécanisme de consentement si nécessaire.
- **Hébergement** : l'API de contact utilise le système de fichiers local en l'absence de fournisseur configuré ; ce mode n'est pas fiable sur un hébergement serverless. Configurez Resend, un webhook, Telegram ou Discord avant la mise en ligne.
- **Langue anglaise** : détection et traduction côté navigateur (`navigator.languages[0]`) ; le français est le contenu source et l'anglais le repli pour toutes les autres langues. Le HTML initial servi reste français avant l'exécution du JavaScript : prévoir une internationalisation serveur (routes `/en`) si le SEO anglophone ou un rendu sans JavaScript bilingue étaient demandés.
- **Images distantes** : si vous utilisez un CDN pour vos visuels de portfolio, autorisez le domaine dans `images.remotePatterns` de `next.config.ts` (les images locales dans `public/portfolio/` fonctionnent sans configuration).
- **Polices** : Space Grotesk, Instrument Serif et JetBrains Mono sont distribuées sous SIL Open Font License ; les textes de licence se trouvent dans `src/app/fonts/LICENSE-*.txt`.
- **Thème clair** : le choix de thème est stocké uniquement côté navigateur (`localStorage`) et n'envoie aucune donnée à un serveur. Si vous ajoutez ultérieurement des scripts tiers, vérifiez qu'ils respectent les deux thèmes et la politique de confidentialité.
