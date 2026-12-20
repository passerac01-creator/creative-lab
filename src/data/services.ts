export type ServiceVisualId = "web" | "apps" | "motion" | "design";

export type Service = {
  id: string;
  anchor: string;
  number: string;
  title: string;
  navTitle: string;
  promise: string;
  intro: string;
  description: string;
  items: string[];
  deliverables: string[];
  visual: ServiceVisualId;
  contactType: string;
  ctaLabel: string;
  homeCtaLabel: string;
};

export const services: Service[] = [
  {
    id: "creation-web",
    anchor: "creation-web",
    number: "01",
    title: "Création web",
    navTitle: "Création web",
    promise: "Des sites qui inspirent confiance en quelques secondes.",
    intro:
      "Votre site est souvent le premier contact avec votre entreprise. Nous en faisons un atout clair, rapide et mémorable — pas une simple brochure en ligne.",
    description:
      "Nous concevons des sites sur mesure qui allient une direction artistique forte, une expérience fluide et des bases techniques solides. Chaque page a un rôle : présenter votre valeur, répondre aux hésitations et guider le visiteur vers l'action.",
    items: [
      "Sites vitrines professionnels",
      "Sites institutionnels et corporate",
      "Sites e-commerce",
      "Sites immobiliers",
      "Sites événementiels",
      "Landing pages commerciales",
      "Sites personnalisés et plateformes web",
    ],
    deliverables: [
      "Design sur mesure",
      "Développement responsive",
      "SEO technique",
      "Mise en ligne accompagnée",
    ],
    visual: "web",
    contactType: "site-web",
    ctaLabel: "Parler de mon site web",
    homeCtaLabel: "Discuter d'un site web",
  },
  {
    id: "applications",
    anchor: "applications",
    number: "02",
    title: "Applications & solutions digitales",
    navTitle: "Applications",
    promise: "Des outils qui travaillent vraiment pour vous.",
    intro:
      "Quand les tableurs et les process manuels ralentissent votre croissance, nous construisons les outils qui remettent de l'ordre, automatisent le répétitif et donnent de la visibilité.",
    description:
      "De la première maquette au déploiement, nous concevons des applications fiables et évolutives, pensées pour vos équipes comme pour vos clients. Nous partons de vos usages réels, pas d'une fonctionnalité à la mode.",
    items: [
      "Applications web",
      "Applications mobiles",
      "Logiciels métiers",
      "Plateformes de gestion",
      "Tableaux de bord et systèmes administratifs",
      "Automatisation de processus",
      "Solutions SaaS",
      "Conception de MVP pour startups",
    ],
    deliverables: [
      "Cadrage fonctionnel",
      "UI/UX et prototype",
      "Développement sur mesure",
      "Tests et déploiement",
    ],
    visual: "apps",
    contactType: "application",
    ctaLabel: "Parler de mon application",
    homeCtaLabel: "Discuter d'une application",
  },
  {
    id: "motion",
    anchor: "motion-video",
    number: "03",
    title: "Motion design & vidéo",
    navTitle: "Motion & vidéo",
    promise: "Des histoires qui arrêtent le scroll.",
    intro:
      "Une vidéo réussie ne se contente pas d'être belle : elle capture l'attention, clarifie votre promesse et laisse une impression durable.",
    description:
      "Nous imaginons et produisons des contenus animés et filmiques qui donnent du relief à votre marque : du concept créatif à la direction artistique, au storyboard, à l'animation et au montage final.",
    items: [
      "Films publicitaires",
      "Motion design 2D et 3D",
      "Vidéos promotionnelles",
      "Vidéos explicatives",
      "Animation de logos",
      "Publicités pour les réseaux sociaux",
      "Présentations de produits et services",
    ],
    deliverables: [
      "Concept et scénario",
      "Direction artistique",
      "Animation 2D/3D et montage",
      "Formats adaptés aux plateformes",
    ],
    visual: "motion",
    contactType: "motion-video",
    ctaLabel: "Parler de ma vidéo",
    homeCtaLabel: "Discuter d'un projet vidéo",
  },
  {
    id: "design",
    anchor: "design-identite",
    number: "04",
    title: "Design & identité visuelle",
    navTitle: "Design & identité",
    promise: "Une marque cohérente, sur tous les points de contact.",
    intro:
      "Une identité forte ne se résume pas à un logo. C'est un système visuel et verbal qui rend votre marque reconnaissable, crédible et désirable.",
    description:
      "Nous construisons des identités et des interfaces pensées pour vivre partout : site web, réseaux sociaux, supports imprimés, applications. Une direction claire, des règles simples, une cohérence qui dure.",
    items: [
      "Identité de marque",
      "Création de logos",
      "Supports publicitaires",
      "UI/UX design",
      "Prototypes et maquettes Figma",
    ],
    deliverables: [
      "Direction artistique",
      "Logo et système visuel",
      "UI/UX et prototype Figma",
      "Charte et supports",
    ],
    visual: "design",
    contactType: "design-identite",
    ctaLabel: "Parler de mon identité",
    homeCtaLabel: "Discuter d'une identité",
  },
];

export function getServiceByAnchor(anchor: string): Service | undefined {
  return services.find((service) => service.anchor === anchor);
}
