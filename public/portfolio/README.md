# Visuels du portfolio

Déposez ici les images de vos vraies réalisations, puis référencez-les dans `src/data/projects.ts`.

## Formats conseillés

| Usage | Format | Poids conseillé |
| --- | --- | --- |
| Couverture (`coverImage`) | JPG / WebP / AVIF, ratio **4:3** (ex. 1600 × 1200 px) ou 16:10 | < 300 Ko |
| Galerie (`gallery`) | JPG / WebP / AVIF, ratio **16:10** (ex. 1600 × 1000 px) | < 300 Ko |
| Image Open Graph | PNG 1200 × 630 px (`public/og-image.png`) | < 300 Ko |

## Exemple

```ts
{
  slug: "mon-super-projet",
  index: "01",
  title: "Mon super projet",
  categoryLabel: "Site vitrine",
  filter: "web",
  visual: "ecommerce",        // visuel de secours si l'image ne charge pas
  year: "2026",
  isConcept: false,           // retire le badge « Concept »
  coverImage: "/portfolio/mon-super-projet-cover.jpg",
  coverAlt: "Page d'accueil du site Mon super projet",
  gallery: [
    { src: "/portfolio/mon-super-projet-01.jpg", alt: "Page d'accueil", caption: "Accueil éditorial" },
    { src: "/portfolio/mon-super-projet-02.jpg", alt: "Fiche produit", caption: "Fiche produit" },
  ],
  // … autres champs éditoriaux
}
```

Les images sont servies par `next/image` (formats AVIF/WebP automatiques, `sizes` adaptés). Aucune configuration supplémentaire n'est nécessaire pour des fichiers locaux.
