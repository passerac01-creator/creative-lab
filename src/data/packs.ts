import type { IconName } from "@/components/ui/icons";

export type PackItem = {
  label: string;
  /** Ligne mise en avant (icône étincelle, texte plus marqué). */
  highlight?: boolean;
};

export type PackSection = {
  title: string;
  /** "list" : prestations détaillées ; "tags" : types / formats en pastilles. */
  kind?: "list" | "tags";
  items: PackItem[];
};

export type OfferPack = {
  id: string;
  number: string;
  name: string;
  kicker: string;
  description: string;
  pricePrefix: string;
  price: string;
  /** Libellé du bouton de la carte (défaut : « Demander ce pack »). */
  ctaLabel?: string;
  badge?: string;
  featured?: boolean;
  icon: IconName;
  href: string;
  sections: PackSection[];
};

/** Montants indicatifs en FCFA, affichés tels quels dans la section Packs. */
export const packCurrency = "FCFA";

export const packs: OfferPack[] = [
  {
    id: "identite-motion",
    number: "01",
    name: "Identité & Motion",
    kicker: "Pour se lancer avec impact",
    description:
      "Une identité graphique complète et une vidéo motion design pour présenter votre activité avec clarté et caractère.",
    pricePrefix: "Tarif du pack",
    price: "25 000 FCFA",
    badge: "Essentiel",
    icon: "pen",
    href: "/contact?type=design-identite",
    sections: [
      {
        title: "Identité graphique",
        kind: "list",
        items: [
          { label: "Logo & déclinaisons" },
          { label: "Palette, typographies & charte d'usage" },
          { label: "Papeterie : cartes de visite, entête" },
          {
            label:
              "Kit réseaux sociaux : photo de profil, bannière, gabarits de publications",
          },
        ],
      },
      {
        title: "Motion design",
        kind: "list",
        items: [
          { label: "Vidéo motion présentant votre activité", highlight: true },
          { label: "Logo animé & messages clés" },
          { label: "Formats adaptés aux réseaux sociaux" },
        ],
      },
    ],
  },
  {
    id: "site-web-motion",
    number: "02",
    name: "Site web & Visibilité",
    kicker: "Pour être trouvé et convertir",
    description:
      "Un site web sur mesure, du design au référencement, avec nom de domaine, hébergement et une vidéo motion pour présenter vos services.",
    pricePrefix: "À partir de",
    price: "50 000 FCFA",
    badge: "Le plus complet",
    featured: true,
    icon: "layers",
    href: "/contact?type=site-web",
    sections: [
      {
        title: "Tous types de sites",
        kind: "tags",
        items: [
          { label: "Site vitrine" },
          { label: "Institutionnel" },
          { label: "E-commerce" },
          { label: "Landing page" },
          { label: "Portfolio" },
          { label: "Site événementiel" },
          { label: "Blog & média" },
          { label: "Réservation" },
          { label: "Multilingue" },
          { label: "Refonte" },
        ],
      },
      {
        title: "Prestations & inclus",
        kind: "list",
        items: [
          { label: "Design UI/UX & développement responsive" },
          { label: "Contenus, formulaires, réservation & paiement en ligne" },
          {
            label:
              "SEO : audit, optimisation technique, contenus, mots-clés & référencement local",
          },
          { label: "Analytics & suivi des performances" },
          { label: "Nom de domaine + hébergement inclus" },
          { label: "Prise en main & accompagnement au lancement" },
          { label: "Vidéo motion design présentant vos services", highlight: true },
        ],
      },
    ],
  },
  {
    id: "saas-solution-motion",
    number: "03",
    name: "SaaS & Solution digitale",
    kicker: "Pour digitaliser votre activité",
    description:
      "Un SaaS ou une solution digitale sur mesure pour transformer votre activité, accompagné d'une vidéo motion design qui la met en valeur.",
    pricePrefix: "Sur mesure",
    price: "Discutons-en",
    ctaLabel: "Discuter avec nous",
    badge: "Sur mesure",
    icon: "code",
    href: "/contact?type=application",
    sections: [
      {
        title: "Solution digitale",
        kind: "list",
        items: [
          { label: "SaaS ou application métier sur mesure" },
          { label: "Design UI/UX & parcours utilisateurs" },
          {
            label:
              "Développement web, tableaux de bord & automatisations",
          },
          { label: "Comptes, rôles & sécurité des données" },
          { label: "Accompagnement au lancement & à la prise en main" },
        ],
      },
      {
        title: "Formats possibles",
        kind: "tags",
        items: [
          { label: "SaaS" },
          { label: "Application métier" },
          { label: "Espace client" },
          { label: "Plateforme de réservation" },
          { label: "Automatisation" },
        ],
      },
      {
        title: "Motion design",
        kind: "list",
        items: [
          { label: "Vidéo motion présentant votre produit ou service", highlight: true },
          { label: "Déclinaisons pour les réseaux sociaux" },
        ],
      },
    ],
  },
];

export const packsNote =
  "Tarifs indicatifs en FCFA. Chaque pack est ajusté à votre périmètre et fait l'objet d'un devis clair après un premier échange sans engagement.";
