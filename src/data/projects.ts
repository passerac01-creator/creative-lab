export type ProjectFilter = "web" | "applications" | "motion";

export type ProjectVisual =
  | "ecommerce"
  | "corporate"
  | "realestate"
  | "saas"
  | "management"
  | "motion"
  | "hospitality"
  | "artisan"
  | "agriculture";

export type ProjectPaletteColor = {
  name: string;
  hex: string;
};

export type Project = {
  slug: string;
  index: string;
  title: string;
  category: string;
  categoryLabel: string;
  filter: ProjectFilter;
  visual: ProjectVisual;
  year: string;
  isConcept: boolean;
  tagline: string;
  pitch: string;
  context: string;
  objective: string;
  solution: string;
  solutionPoints: string[];
  highlights: string[];
  services: string[];
  palette: ProjectPaletteColor[];
  typography: string;
  /** Remplacer par le visuel de votre vraie réalisation (ex. "/portfolio/mon-projet.jpg"). */
  coverImage?: string;
  coverAlt?: string;
  /** Capture vidéo du site de démonstration (défilement du haut jusqu'au footer). */
  previewVideo?: string;
  /** Poster affiché avant la lecture de la vidéo (et en repli mouvement réduit). */
  previewPoster?: string;
  /** Alternative textuelle du poster de la vidéo. */
  previewPosterAlt?: string;
  /** Photographie d'ambiance ou de personne affichée en hero de la fiche projet. */
  heroImage?: string;
  heroImageAlt?: string;
  /** Dimensions de l'image hero (métadonnées Open Graph) — 1920×1080 par défaut. */
  heroImageWidth?: number;
  heroImageHeight?: number;
  /** URL du site en ligne (projets réels). */
  liveUrl?: string;
  /** Mention affichée sous le hero et dans l'encart concept (ex. visuels générés par IA). */
  imageCredit?: string;
  /** Galerie optionnelle pour la fiche projet (images 16:9 de préférence). */
  gallery?: { src: string; alt: string; caption?: string }[];
};

/**
 * PORTFOLIO — 3 réalisations réelles + 6 concepts de démonstration.
 *
 * • BlueStone Company Ltd, Design et Koncepts et Ahoénouyé sont de vrais
 *   projets, capturés depuis leurs sites en ligne (vidéos MP4 + posters).
 *   Ils portent `isConcept: false`, `liveUrl` et n'ont pas d'`imageCredit`.
 * • Les six concepts suivants (Maison Éléa, Maison Baobab, Atelier Kora,
 *   Pilot, Terra Nova, Volt) sont fictifs, signalés par `imageCredit` et
 *   l'encart de transparence. Maison Baobab, Atelier Kora et Terra Nova
 *   utilisent des visuels générés par IA (Flow).
 *
 * Pour ajouter une réalisation :
 * 1. Déposez sa capture dans public/previews/ (MP4 + poster) et son hero.
 * 2. Dupliquez un objet projet réel ci-dessous, passez `isConcept: false`.
 * 3. Renseignez `previewVideo`, `previewPoster`, `heroImage`, `liveUrl`.
 */
export const projects: Project[] = [
  {
    slug: "bluestone",
    index: "01",
    title: "BlueStone Company Ltd",
    category: "Infrastructure & développement",
    categoryLabel: "Infrastructure & développement",
    filter: "web",
    visual: "corporate",
    year: "2026",
    isConcept: false,
    tagline: "Relier les opportunités d'infrastructure à l'expertise qui les concrétise.",
    pitch:
      "Site institutionnel bilingue pour BlueStone Company Ltd, société basée à Yaoundé et dédiée au développement d'infrastructures et à la livraison de projets en Afrique.",
    context:
      "BlueStone Company Ltd met en relation les opportunités d'infrastructures africaines avec l'ingénierie, les solutions techniques, les ressources d'investissement et les capacités de mise en œuvre. Pour présenter ce positionnement exigeant, le site devait raconter une vision de long terme — « Foundations for Generations » — tout en rendant lisibles des services et des secteurs variés.",
    objective:
      "Installer une crédibilité institutionnelle immédiate, structurer une offre complexe en six piliers de services et six familles de secteurs, et faciliter la prise de contact autour d'une opportunité d'infrastructure.",
    solution:
      "Un site corporate éditorial et bilingue construit autour d'une image forte : un pont en construction au coucher du soleil. Le récit alterne grands titres, photos de chantiers et de terrain, repères clés et appels à l'action dédiés « Discuss Your Infrastructure Opportunity » et « Submit a Business Enquiry ». L'en-tête, le sélecteur anglais/français et les parcours vers les services, partenariats, gouvernance et contact rythment la navigation.",
    solutionPoints: [
      "Direction artistique corporate et récit de marque",
      "Architecture bilingue anglais / français",
      "Six piliers de services et secteurs prioritaires détaillés",
      "Parcours de demande d'affaires et contact direct",
    ],
    highlights: [
      "Site corporate bilingue",
      "Récit « Foundations for Generations »",
      "Contact affaires dédié",
    ],
    services: ["Création web", "UI/UX design", "Intégration multilingue"],
    palette: [
      { name: "Navy", hex: "#081D45" },
      { name: "Bleu", hex: "#0A3D91" },
      { name: "Ambre", hex: "#F4B223" },
      { name: "Ivoire", hex: "#F6F3F0" },
    ],
    typography: "DM Sans & Libre Franklin",
    previewVideo: "/previews/bluestone.mp4",
    previewPoster: "/previews/bluestone-poster.jpg",
    previewPosterAlt:
      "Aperçu du site BlueStone Company Ltd : pont en construction au soleil couchant, deux ingénieurs en casque et le titre Connecting Expertise",
    heroImage: "/previews/bluestone-hero.jpg",
    heroImageAlt:
      "Pont en construction au coucher du soleil avec deux ingénieurs casqués sur le tablier",
    heroImageWidth: 1600,
    heroImageHeight: 900,
    liveUrl: "https://bluestonecorp.ca/",
  },
  {
    slug: "design-et-koncepts",
    index: "02",
    title: "Design et Koncepts",
    category: "Communication & médias",
    categoryLabel: "Communication & médias",
    filter: "web",
    visual: "corporate",
    year: "2026",
    isConcept: false,
    tagline: "Être vu et reconnu : une agence gabonaise qui donne vie aux marques.",
    pitch:
      "Site vitrine immersif pour Design et Koncepts, agence de communication gabonaise spécialisée en communication digitale, médias, création d'objets et cadeaux d'entreprise.",
    context:
      "Design et Koncepts accompagne entreprises, institutions et organisations au Gabon dans la valorisation de leur image, le développement de leur notoriété et l'atteinte de leurs objectifs de communication. L'agence conçoit des stratégies innovantes en associant outils digitaux, médias et objets publicitaires personnalisés.",
    objective:
      "Traduire ce savoir-faire en expérience de marque : marquer dès la première seconde, présenter les quatre domaines d'expertise, exposer les réalisations et les références clients, puis guider vers la prise de contact.",
    solution:
      "Un site one-page plein écran, construit comme une suite de tableaux animés : ouverture sur le logotype D, introduction sur la mission de l'agence, domaines d'expertise « Digital & Média » et « Créa d'objets », réalisations dont les magazines Économie Gabon Plus, mur de logos clients (PwC, Finam, AltEmploi…) et formulaire de contact. La navigation se fait au scroll, aux flèches ou au clavier, avec un curseur personnalisé et une direction artistique noir et orange.",
    solutionPoints: [
      "Expérience plein écran scénarisée par slides",
      "Introduction animée et curseur personnalisé",
      "Domaines d'expertise et réalisations Économie Gabon Plus",
      "Mur de références clients et formulaire de contact",
    ],
    highlights: [
      "Site one-page immersif",
      "Direction artistique noir & orange",
      "Réalisations et références mises en scène",
    ],
    services: ["Création web", "UI/UX design", "Direction artistique"],
    palette: [
      { name: "Noir", hex: "#000000" },
      { name: "Orange", hex: "#F05A24" },
      { name: "Jaune", hex: "#F4B223" },
      { name: "Ivoire", hex: "#F4F1EC" },
    ],
    typography: "Sora, Hind Vadodara & Poppins",
    previewVideo: "/previews/design-et-koncepts.mp4",
    previewPoster: "/previews/design-et-koncepts-poster.jpg",
    previewPosterAlt:
      "Aperçu du site Design et Koncepts : introduction animée sur fond noir et orange, agence de communication au Gabon",
    liveUrl: "https://designetkoncepts.com/",
  },
  {
    slug: "ahoenouye",
    index: "03",
    title: "Ahoénouyé",
    category: "E-commerce alimentaire",
    categoryLabel: "E-commerce alimentaire",
    filter: "web",
    visual: "ecommerce",
    year: "2026",
    isConcept: false,
    tagline: "Le goût de la maison, sans aucune corvée.",
    pitch:
      "Boutique en ligne pour Ahoénouyé (Lomé, Togo) : 21 farines traditionnelles prêtes à cuisiner, présentées et commandées sur WhatsApp.",
    context:
      "Ahoénouyé prépare des farines traditionnelles togolaises — ablo, foufou, koko, adowè, ema, aklui… — en réalisant le long travail de préparation : trier, laver, fermenter, sécher, moudre. Le site devait vendre en ligne, rassurer la diaspora et expliquer simplement l'usage de chaque farine.",
    objective:
      "Donner faim, expliquer l'usage de chaque farine (plats, bouillies, bébés, diaspora), fluidifier la commande WhatsApp et mettre en avant la preuve sociale TikTok de la marque.",
    solution:
      "Une boutique éditoriale chaleureuse aux couleurs du Togo : hero produits et promesse « Le goût de la maison, sans aucune corvée », preuves TikTok (19K abonnés, 84,9K j'aime, 327,9K vues), fiche produit par farine avec prix en F CFA, quantités et formats (1 kg / 1,5 kg), panier, pop-up promotion livraison gratuite et parcours de commande vers WhatsApp. Le site porte la signature « Designed by CreativLab » en pied de page.",
    solutionPoints: [
      "Boutique et fiches produits pour 21 farines",
      "Commande WhatsApp et formats multiples",
      "Preuve sociale TikTok et réassurance",
      "Pop-up offres et livraison gratuite",
    ],
    highlights: [
      "E-commerce alimentaire au Togo",
      "Fiches produits et commande WhatsApp",
      "Identité chaleureuse vert, crème, rouge & jaune",
    ],
    services: ["Création web", "E-commerce", "UI/UX design"],
    palette: [
      { name: "Vert forêt", hex: "#0E3B22" },
      { name: "Crème", hex: "#F6EFDC" },
      { name: "Rouge", hex: "#E3262B" },
      { name: "Jaune", hex: "#F4C21B" },
    ],
    typography: "Fraunces & Poppins",
    previewVideo: "/previews/ahoenouye.mp4",
    previewPoster: "/previews/ahoenouye-poster.jpg",
    previewPosterAlt:
      "Aperçu du site Ahoénouyé : pots de farines traditionnelles togolaises et promesse Le goût de la maison, sans aucune corvée",
    heroImage: "/previews/ahoenouye-hero.jpg",
    heroImageAlt:
      "Farines traditionnelles Ahoénouyé (Ablo, Koko, Adowè) entourées de plats togolais et de céréales",
    heroImageWidth: 1920,
    heroImageHeight: 1080,
    liveUrl: "https://ahoenouye.com/",
  },
  {
    slug: "maison-elea",
    index: "04",
    title: "Maison Éléa",
    category: "E-commerce premium",
    categoryLabel: "E-commerce premium",
    filter: "web",
    visual: "ecommerce",
    year: "2026",
    isConcept: true,
    tagline: "Un écrin digital pour des objets de caractère.",
    pitch:
      "Boutique en ligne haut de gamme pour une maison d'objets et de mobilier d'auteur : une expérience d'achat lente, sensorielle et résolument contemporaine.",
    context:
      "Maison Éléa imagine et édite des pièces de mobilier et des objets façonnés en petites séries. Un positionnement artisanal et premium, qui méritait mieux qu'une boutique standard où les produits se ressemblent tous.",
    objective:
      "Créer une expérience e-commerce qui retranscrit le soin apporté aux objets : mise en scène éditoriale, fiches produits claires, parcours d'achat court et confiance immédiate, sur mobile comme sur desktop.",
    solution:
      "Nous avons construit une boutique à l'esthétique de galerie : une page d'accueil éditoriale, des collections racontées, des fiches produits qui donnent la part belle à la matière et des micro-interactions discrètes. Le paiement est fluide, la recherche de produits évidente, et chaque détail ramène à l'univers de la maison.",
    solutionPoints: [
      "Direction artistique éditoriale et mise en scène produit",
      "Parcours d'achat simplifié en trois étapes",
      "Fiches produits modulaires : matières, dimensions, entretien",
      "Recherche, filtres et panier latéral pensés pour le mobile",
    ],
    highlights: [
      "Design éditorial et mise en scène produit",
      "Expérience e-commerce mobile-first",
      "Système de composants réutilisables",
    ],
    services: ["Création web", "Design & identité visuelle", "UI/UX design"],
    palette: [
      { name: "Encre", hex: "#122018" },
      { name: "Sable", hex: "#E8E1D3" },
      { name: "Terre", hex: "#C86B4A" },
      { name: "Lumière", hex: "#F7F3EB" },
    ],
    typography: "Space Grotesk & Instrument Serif",
    heroImage: "/images/projects/maison-elea-hero.webp",
    heroImageAlt:
      "Fondatrice africaine de Maison Éléa souriante dans son showroom, entourée de mobilier en chêne, céramiques et d'une sphère corail",
    imageCredit:
      "Portrait et site de démonstration générés par IA pour ce concept — personnes et marque fictives.",
    previewVideo: "/previews/maison-elea.mp4",
    previewPoster: "/previews/maison-elea-poster.jpg",
    previewPosterAlt:
      "Aperçu du site Maison Éléa : accueil éditorial avec sa fondatrice dans le showroom",
  },
  {
    slug: "atelier-kora",
    index: "05",
    title: "Atelier Kora",
    category: "Artisanat & e-commerce",
    categoryLabel: "Boutique artisanale",
    filter: "web",
    visual: "artisan",
    year: "2026",
    isConcept: true,
    tagline: "Le geste artisanal, mis en scène comme une pièce unique.",
    pitch:
      "Boutique en ligne pour un atelier ouest-africain de céramique, de vannerie et de bois : des pièces faites main, racontées avec justesse et vendues sans intermédiaire.",
    context:
      "Atelier Kora façonne à la main céramiques, vanneries et pièces en bois dans son atelier ouest-africain. Chaque pièce est unique, façonnée en petite série. En ligne, l'atelier ne disposait que d'un catalogue PDF envoyé à la demande : difficile de montrer le geste, la matière et de vendre sans intermédiaire.",
    objective:
      "Ouvrir une boutique en ligne à la hauteur du travail de l'atelier : raconter la fabrication, présenter les pièces avec justesse et permettre d'acheter — ou de commander une pièce sur mesure — sans dénaturer l'esprit artisanal.",
    solution:
      "Une boutique éditoriale inspirée d'un catalogue d'exposition : grandes photographies de matières, fiches produits courtes et sensibles, panier fluide et paiement rassurant. Un espace « sur-mesure » invite à décrire un projet, tandis que le journal de l'atelier entretient le lien avec les collectionneurs.",
    solutionPoints: [
      "Boutique en ligne et fiches produits éditoriales",
      "Parcours sur-mesure et demande de devis",
      "Journal de l'atelier et coulisses de fabrication",
      "Panier et paiement mobile simplifiés",
    ],
    highlights: [
      "E-commerce artisanal haut de gamme",
      "Mise en récit du savoir-faire",
      "Parcours sur-mesure fluide",
    ],
    services: ["Création web", "UI/UX design", "Direction artistique"],
    palette: [
      { name: "Ivoire", hex: "#F7F3EB" },
      { name: "Indigo", hex: "#1B2A4A" },
      { name: "Terre cuite", hex: "#C86B4A" },
      { name: "Sable", hex: "#E8E1D3" },
    ],
    typography: "Space Grotesk & Instrument Serif",
    coverImage: "/images/projects/atelier-kora-ui.webp",
    coverAlt:
      "Interface de la boutique Atelier Kora : vases en terre cuite, paniers tressés et titre Façonné à la main, pensé pour durer",
    heroImage: "/images/projects/atelier-kora-hero.webp",
    heroImageAlt:
      "Artisan africain souriant, en tablier d'indigo, façonnant un bol en bois dans un atelier ensoleillé",
    imageCredit:
      "Portrait, photographie d'ambiance et interface générés par IA pour ce concept — personnes et marque fictives.",
    previewVideo: "/previews/atelier-kora.mp4",
    previewPoster: "/previews/atelier-kora-poster.jpg",
    previewPosterAlt:
      "Aperçu du site Atelier Kora : accueil avec l'artisan façonnant un bol en bois dans son atelier",
  },
  {
    slug: "maison-baobab",
    index: "06",
    title: "Maison Baobab",
    category: "Hôtellerie & réservation",
    categoryLabel: "Site hôtelier",
    filter: "web",
    visual: "hospitality",
    year: "2026",
    isConcept: true,
    tagline: "L'hospitalité africaine, racontée avant même la réservation.",
    pitch:
      "Site de réservation et vitrine éditoriale pour un hôtel-boutique ouest-africain : une immersion sensorielle qui transforme la visite en séjour.",
    context:
      "Maison Baobab imagine un hôtel-boutique de dix-huit chambres entre terre cuite, bois sculpté et jardins tropicaux. Sur place, tout invite à ralentir ; en ligne, il n'existait qu'une page de présentation figée, sans réservation directe ni récit du lieu.",
    objective:
      "Faire ressentir l'hospitalité avant le départ, donner confiance aux voyageurs exigeants et rendre la réservation directe simple, y compris depuis un mobile, sans intermédiaire.",
    solution:
      "Nous avons composé un site hôtelier qui se parcourt comme un carnet de voyage : une page d'accueil cinématographique, des chambres racontées par leurs matières et leurs lumières, et un moteur de disponibilités en trois gestes. Un espace « expériences » met en avant les ateliers et tables locales, tandis que la conciergerie reste joignable en un clin d'œil.",
    solutionPoints: [
      "Direction artistique et récit photographique du lieu",
      "Moteur de réservation : dates, voyageurs, chambres",
      "Fiches chambres et suites éditorialisées",
      "Espace expériences et demande de conciergerie",
    ],
    highlights: [
      "Récit d'hospitalité sensoriel",
      "Réservation directe pensée pour le mobile",
      "Interface hôtelière sur mesure",
    ],
    services: ["Création web", "UI/UX design", "Direction artistique"],
    palette: [
      { name: "Sable", hex: "#E8E1D3" },
      { name: "Vert forêt", hex: "#14342B" },
      { name: "Terre cuite", hex: "#C86B4A" },
      { name: "Ivoire", hex: "#F7F3EB" },
    ],
    typography: "Instrument Serif & Space Grotesk",
    coverImage: "/images/projects/maison-baobab-ui.webp",
    coverAlt:
      "Interface du site de réservation Maison Baobab : hébergement africain en terre cuite, piscine et barre de réservation",
    heroImage: "/images/projects/maison-baobab-hero.webp",
    heroImageAlt:
      "Directrice d'hôtel africaine souriante, comptable de réservations à la main, dans le lobby d'un hôtel-boutique en terre cuite",
    imageCredit:
      "Portrait, photographie d'ambiance et interface générés par IA pour ce concept — personnes et marque fictives.",
    previewVideo: "/previews/maison-baobab.mp4",
    previewPoster: "/previews/maison-baobab-poster.jpg",
    previewPosterAlt:
      "Aperçu du site Maison Baobab : accueil avec la directrice de l'hôtel dans le lobby en terre cuite",
  },
  {
    slug: "pilot",
    index: "07",
    title: "Pilot",
    category: "Dashboard SaaS",
    categoryLabel: "Dashboard SaaS",
    filter: "applications",
    visual: "saas",
    year: "2026",
    isConcept: true,
    tagline: "Toute l'activité commerciale, lisible en un regard.",
    pitch:
      "Concept de tableau de bord SaaS pour une équipe commerciale : les bons indicateurs au bon moment, sans bruit ni surcharge.",
    context:
      "Pilot est un outil de pilotage commercial destiné aux PME qui veulent suivre leur pipeline et leurs revenus sans analyste dédié. La donnée est abondante ; la clarté, plus rare.",
    objective:
      "Concevoir une interface qui transforme des données éparses en décisions concrètes : comprendre sa performance en quelques secondes, repérer les anomalies et savoir quoi faire ensuite.",
    solution:
      "Un dashboard hiérarchisé autour de trois questions : où en est-on, que se passe-t-il, que faut-il faire\u00a0? Les indicateurs clés sont lisibles au premier regard, les graphiques sont épurés et chaque alerte propose une action. Le mode sombre assumé donne au produit une identité technologique immédiatement reconnaissable.",
    solutionPoints: [
      "Architecture de données et hiérarchie des indicateurs",
      "Design system data : graphiques, états, filtres",
      "Vues pipeline, prévisions et alertes actionnables",
      "Onboarding progressif et états vides utiles",
    ],
    highlights: [
      "Data design lisible",
      "Design system complet",
      "Expérience SaaS premium",
    ],
    services: ["Applications & solutions digitales", "UI/UX design", "SaaS & MVP"],
    palette: [
      { name: "Carbone", hex: "#0A0F0D" },
      { name: "Bleu", hex: "#155EEF" },
      { name: "Vert profond", hex: "#18231D" },
      { name: "Brume", hex: "#DCE5DF" },
    ],
    typography: "Space Grotesk & JetBrains Mono",
    heroImage: "/images/projects/pilot-hero.webp",
    heroImageAlt:
      "Directeur commercial africain souriant devant son ordinateur, dans un bureau au crépuscule avec des graphiques de ventes",
    imageCredit:
      "Portrait et site de démonstration générés par IA pour ce concept — personnes et marque fictives.",
    previewVideo: "/previews/pilot.mp4",
    previewPoster: "/previews/pilot-poster.jpg",
    previewPosterAlt:
      "Aperçu du site Pilot : accueil avec un responsable commercial et le tableau de bord produit",
  },
  {
    slug: "terra-nova",
    index: "08",
    title: "Terra Nova",
    category: "Agriculture & pilotage",
    categoryLabel: "Plateforme agricole",
    filter: "applications",
    visual: "agriculture",
    year: "2026",
    isConcept: true,
    tagline: "Des parcelles aux récoltes, la donnée au service du vivant.",
    pitch:
      "Plateforme de gestion et de vente directe pour une exploitation agricole ouest-africaine : parcelles, récoltes, trésorerie et débouchés réunis dans un même outil.",
    context:
      "Terra Nova accompagne des exploitations agricoles ouest-africaines qui veulent mieux suivre leurs parcelles, anticiper les récoltes et vendre directement leurs produits. Entre carnets, appels et tableurs, la donnée existait — mais restait difficile à transformer en décisions.",
    objective:
      "Réunir le suivi des parcelles, des récoltes, des ventes et de la trésorerie dans une interface lisible sur le terrain comme au bureau, et donner à l'exploitante une vision claire de sa semaine.",
    solution:
      "Une plateforme de pilotage agricole organisée autour de quatre entrées : tableau de bord, parcelles, récoltes et ventes. Les indicateurs essentiels sont visibles en un regard, la carte des champs signale les zones à surveiller et le calendrier de récoltes aide à planifier l'équipe. Une attention particulière a été portée à la lisibilité en plein soleil et aux connexions lentes.",
    solutionPoints: [
      "Tableau de bord synthétique : rendement, parcelles, trésorerie",
      "Cartographie des parcelles et santé des cultures",
      "Calendrier des récoltes et répartition des équipes",
      "Suivi des ventes directes et des débouchés",
    ],
    highlights: [
      "Plateforme métier claire",
      "Data-visualisation lisible",
      "Usage mobile sur le terrain",
    ],
    services: ["Applications & solutions digitales", "UI/UX design", "Data & tableaux de bord"],
    palette: [
      { name: "Encre nuit", hex: "#0E2A5C" },
      { name: "Bleu vif", hex: "#155EEF" },
      { name: "Vert récolte", hex: "#3E8E5A" },
      { name: "Ivoire", hex: "#F7F9FC" },
    ],
    typography: "Space Grotesk & JetBrains Mono",
    coverImage: "/images/projects/terra-nova-ui.webp",
    coverAlt:
      "Interface du tableau de bord Terra Nova : cartes de rendement, parcelles, trésorerie et carte des cultures",
    heroImage: "/images/projects/terra-nova-hero.webp",
    heroImageAlt:
      "Agricultrice africaine souriante et pensive dans son champ à l'heure dorée, tablette à la main",
    imageCredit:
      "Portrait, photographie d'ambiance et interface générés par IA pour ce concept — personnes et marque fictives.",
    previewVideo: "/previews/terra-nova.mp4",
    previewPoster: "/previews/terra-nova-poster.jpg",
    previewPosterAlt:
      "Aperçu du site Terra Nova : accueil avec une agricultrice dans son champ et le tableau de bord de gestion",
  },
  {
    slug: "volt",
    index: "09",
    title: "Volt",
    category: "Publicité motion design",
    categoryLabel: "Publicité motion design",
    filter: "motion",
    visual: "motion",
    year: "2026",
    isConcept: true,
    tagline: "Trente secondes pour faire bouger l'attention.",
    pitch:
      "Concept de film publicitaire motion design pour le lancement d'une boisson énergisante : rythmé, graphique et taillé pour les réseaux sociaux.",
    context:
      "Volt est une jeune marque de boisson énergisante qui vise une clientèle urbaine et connectée. Sur des feeds saturés, un message classique n'a aucune chance de s'arrêter.",
    objective:
      "Créer un film court, immédiatement identifiable, déclinable en formats verticaux et horizontaux, qui installe l'énergie de la marque sans montrer un produit figé.",
    solution:
      "Un manifeste visuel en trois temps : la tension, l'impulsion, le mouvement. Typographie cinétique, formes 3D et transitions rythmées composent un film de 30 secondes, décliné en 15, 10 et 6 secondes pour les réseaux sociaux.",
    solutionPoints: [
      "Concept créatif et storyboard",
      "Direction artistique et animation 2D/3D",
      "Sound design et montage rythmique",
      "Déclinaisons 16:9, 9:16 et 1:1",
    ],
    highlights: [
      "Motion design 2D/3D",
      "Écriture cinétique et sound design",
      "Formats multi-plateformes",
    ],
    services: ["Motion design & vidéo", "Direction artistique", "Publicités réseaux sociaux"],
    palette: [
      { name: "Bleu", hex: "#155EEF" },
      { name: "Noir", hex: "#080B0A" },
      { name: "Blanc", hex: "#F5F5F0" },
      { name: "Gris", hex: "#929A94" },
    ],
    typography: "Space Grotesk & JetBrains Mono",
    heroImage: "/images/projects/volt-hero.webp",
    heroImageAlt:
      "Danseur africain souriant en pleine impulsion dans une lumière bleue électrique, entouré de sphères métalliques",
    imageCredit:
      "Portrait et site de démonstration générés par IA pour ce concept — personnes et marque fictives.",
    previewVideo: "/previews/volt.mp4",
    previewPoster: "/previews/volt-poster.jpg",
    previewPosterAlt:
      "Aperçu du site Volt : accueil campagne avec le danseur en pleine énergie et le titre Make it move",
  },
];

export const projectFilters: { value: "all" | ProjectFilter; label: string }[] = [
  { value: "all", label: "Tous les projets" },
  { value: "web", label: "Sites web" },
  { value: "applications", label: "Applications" },
  { value: "motion", label: "Motion design" },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

export const conceptDisclaimer =
  "Concept de démonstration imaginé par Creative Lab. Ce projet est fictif, ne correspond à aucune mission client réelle et ne s'appuie sur aucun résultat commercial.";
