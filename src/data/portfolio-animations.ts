export type PortfolioAnimationKey =
  | "crossfade"
  | "curtain"
  | "center"
  | "flip"
  | "depth"
  | "parallax"
  | "blur"
  | "zoom"
  | "elastic"
  | "cascade";

export type PortfolioAnimation = {
  /** Ancre de la démo sur la page de prévisualisation. */
  id: string;
  key: PortfolioAnimationKey;
  number: string;
  name: string;
  description: string;
  /** Trois repères courts affichés sous la description. */
  tags: string[];
};

/**
 * Dix propositions de transition verticale entre deux réalisations,
 * testées une par une sur /apercu-animations. Aucune n'est encore
 * intégrée à la page publique /realisations : le choix reste à faire.
 */
export const portfolioAnimations: PortfolioAnimation[] = [
  {
    id: "demo-01",
    key: "crossfade",
    number: "01",
    name: "Fondu ascendant",
    description:
      "Fondu croisé vertical avec une légère montée : la page sort par le haut, la suivante arrive d'en bas avec un souffle d'échelle. Souple, lisible, intemporel.",
    tags: ["Opacité croisée", "Montée ↑ / ↓ douce", "Échelle 1,02"],
  },
  {
    id: "demo-02",
    key: "curtain",
    number: "02",
    name: "Rideau descendant",
    description:
      "La nouvelle réalisation se dévoile du haut vers le bas, comme un rideau que l'on tire ; la précédente s'assombrit et recule doucement derrière.",
    tags: ["Masque vertical", "Révélation haut → bas", "Image en léger zoom"],
  },
  {
    id: "demo-03",
    key: "center",
    number: "03",
    name: "Ouverture centrale",
    description:
      "Un volet vertical s'ouvre depuis la ligne centrale vers le haut et le bas, révélant le site suivant comme une scène qui s'éclaire.",
    tags: ["Ouverture centre → bords", "Masque symétrique", "Léger recul"],
  },
  {
    id: "demo-04",
    key: "flip",
    number: "04",
    name: "Volet 3D",
    description:
      "Les cartes sont empilées et révélées une à une : la suivante monte du bas avec un léger volet 3D et ses quatre coins arrondis, projette une ombre sur la précédente qui reste opaque derrière et recule légèrement. Aucun fondu, aucune transparence.",
    tags: ["Cartes opaques 100 %", "4 coins arrondis", "Ombre portée + volet 3D"],
  },
  {
    id: "demo-05",
    key: "depth",
    number: "05",
    name: "Pile en profondeur",
    description:
      "La nouvelle page monte du bas avec des coins arrondis, comme une feuille posée sur la précédente qui s'enfonce, s'assombrit et se floute légèrement.",
    tags: ["Montée 104 % → 0", "Coins arrondis", "Recul + assombrissement"],
  },
  {
    id: "demo-06",
    key: "parallax",
    number: "06",
    name: "Parallaxe verticale",
    description:
      "La page suivante glisse par-dessus depuis le bas pendant que chaque image contre-défile à l'intérieur : un glissement fluide, sans à-coup, très cinématographique.",
    tags: ["Translation 100 % → 0", "Image en contre-parallaxe 8 %", "Zoom progressif"],
  },
  {
    id: "demo-07",
    key: "blur",
    number: "07",
    name: "Flou focal",
    description:
      "Les deux pages se croisent dans une brume douce : la première se floute en montant, la seconde arrive nette depuis le bas, comme une mise au point.",
    tags: ["Flou 0 → 7 px", "Fondu croisé", "Montée ↑ / ↓"],
  },
  {
    id: "demo-08",
    key: "zoom",
    number: "08",
    name: "Zoom traversée",
    description:
      "La réalisation sort en s'approchant du spectateur, la suivante arrive de plus loin et se pose à l'échelle réelle ; le texte suit avec un léger retard.",
    tags: ["Sortie 1 → 1,12", "Entrée 0,86 → 1", "Texte retardé"],
  },
  {
    id: "demo-09",
    key: "elastic",
    number: "09",
    name: "Glissement élastique",
    description:
      "La page suivante est poussée depuis le bas avec un ressort subtil : elle dépasse à peine sa cible puis se stabilise, pendant que la précédente s'efface vers le haut.",
    tags: ["Ressort amorti", "Débord ≈ 4 %", "Poussée verticale"],
  },
  {
    id: "demo-10",
    key: "cascade",
    number: "10",
    name: "Révélation en cascade",
    description:
      "L'image se dévoile du bas vers le haut comme une page que l'on tourne ; le titre et le texte se lèvent et apparaissent dans un second temps.",
    tags: ["Masque bas → haut", "Texte retardé de 32 %", "Recul + fondu"],
  },
];
