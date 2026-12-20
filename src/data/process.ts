export type ProcessStep = {
  number: string;
  title: string;
  kicker: string;
  description: string;
  deliverable: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    title: "Découverte",
    kicker: "On vous écoute, vraiment.",
    description:
      "Nous clarifions votre activité, vos objectifs, votre audience et les contraintes du projet. Une conversation directe, des questions précises, zéro jargon inutile.",
    deliverable: "Un brief partagé et des objectifs clairs.",
  },
  {
    number: "02",
    title: "Stratégie",
    kicker: "On trace le chemin.",
    description:
      "Positionnement, promesse, arborescence, priorités, indicateurs : nous définissons ce que le projet doit accomplir avant de décider à quoi il ressemblera.",
    deliverable: "Un cadrage stratégique et une feuille de route.",
  },
  {
    number: "03",
    title: "Conception",
    kicker: "On donne forme à l'idée.",
    description:
      "Direction artistique, wireframes, maquettes UI, prototype interactif. Vous voyez, testez et validez le projet avant qu'une seule ligne de code soit écrite.",
    deliverable: "Un prototype validé et une direction artistique.",
  },
  {
    number: "04",
    title: "Développement",
    kicker: "On construit pour de vrai.",
    description:
      "Développement front-end et back-end, intégrations, optimisation des performances, accessibilité et tests. Chaque fonctionnalité est vérifiée avant d'être livrée.",
    deliverable: "Un produit fonctionnel et testé.",
  },
  {
    number: "05",
    title: "Livraison",
    kicker: "On lance, et on vous transmet les clés.",
    description:
      "Mise en ligne, remise des accès et de la documentation, prise en main de votre équipe. Nous restons disponibles pour ajuster et faire évoluer le projet.",
    deliverable: "Un projet en ligne, documenté et maîtrisé.",
  },
];

export type ValueItem = {
  number: string;
  title: string;
  description: string;
};

export const whyUsValues: ValueItem[] = [
  {
    number: "01",
    title: "Sur mesure, vraiment.",
    description:
      "Pas de thème recyclé ni de solution toute faite. Chaque choix part de votre activité, de vos clients et de vos objectifs — jamais d'un modèle préétabli.",
  },
  {
    number: "02",
    title: "Polyvalents par nature.",
    description:
      "Du positionnement au motion design en passant par le code, nous couvrons toute la chaîne. Vous avancez avec un seul partenaire, sans relais perdus.",
  },
  {
    number: "03",
    title: "Créatifs avec méthode.",
    description:
      "L'audace ne sert à rien sans clarté. Nous cherchons l'idée juste, celle qui rend votre offre plus évidente, plus désirable et plus facile à choisir.",
  },
  {
    number: "04",
    title: "Techniquement solides.",
    description:
      "Performance, accessibilité, sécurité, évolutivité : ce qui se voit compte, et ce qui se voit moins aussi. Nous construisons pour durer.",
  },
];

export type Conviction = {
  number: string;
  title: string;
  description: string;
};

export const convictions: Conviction[] = [
  {
    number: "01",
    title: "La clarté avant l'effet.",
    description:
      "Une animation, un graphisme ou une ligne de code n'a de valeur que s'il rend votre message plus clair. Nous préférons toujours l'évidence au spectacle inutile.",
  },
  {
    number: "02",
    title: "Le sur-mesure avant le modèle.",
    description:
      "Votre entreprise ne ressemble à aucune autre. Votre site, votre application et votre image non plus.",
  },
  {
    number: "03",
    title: "L'utile avant le tape-à-l'œil.",
    description:
      "Nous aimons les belles choses. Nous aimons encore plus celles qui travaillent : qui informent, rassurent et font agir.",
  },
  {
    number: "04",
    title: "La relation avant la transaction.",
    description:
      "Nous prenons le temps de comprendre, de dire ce qui est réaliste et de vous accompagner au-delà de la mise en ligne.",
  },
];

export const commitments = [
  {
    title: "Un interlocuteur unique",
    description:
      "Vous échangez directement avec les personnes qui conçoivent et construisent votre projet. Pas d'effet de chaîne, pas de messages déformés.",
  },
  {
    title: "Des étapes validées ensemble",
    description:
      "Chaque phase se termine par un livrable concret que vous validez. Vous savez toujours où nous en sommes et ce qui vient ensuite.",
  },
  {
    title: "La transparence sur les coûts et les délais",
    description:
      "Nous vous disons ce qui est inclus, ce qui ne l'est pas et combien de temps cela prend réellement. Les mauvaises surprises n'apportent rien à personne.",
  },
];
