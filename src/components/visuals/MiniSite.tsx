import Image from "next/image";
import { cn } from "@/lib/utils";

export type MiniSiteId = "web" | "apps" | "motion" | "design";

type MiniSiteConfig = {
  image: string;
  position: string;
  brand: string;
  links: string[];
  navCta: string;
  kicker: string;
  title: string;
  cta: string;
};

/**
 * Aperçus de sites « vivants » (HTML/CSS + photos générées de personnes),
 * utilisés dans les scènes Services (accueil et page Services).
 * Aucune capture d'interface codée n'est utilisée : ce sont de vrais blocs
 * de site avec navigation, titre et bouton, sur une photo d'humain.
 */
export const MINI_SITES: Record<MiniSiteId, MiniSiteConfig> = {
  web: {
    image: "/images/projects/maison-elea-hero.webp",
    position: "64% 36%",
    brand: "Maison Éléa",
    links: ["Nouveautés", "Mobilier", "Objets", "Journal"],
    navCta: "Panier · 2",
    kicker: "E-commerce premium — Collection Automne 2026",
    title: "Des objets qui ont une âme.",
    cta: "Découvrir la collection",
  },
  apps: {
    image: "/images/projects/pilot-hero.webp",
    position: "58% 38%",
    brand: "PILOT",
    links: ["Produit", "Solutions", "Ressources", "Tarifs"],
    navCta: "Essayer",
    kicker: "Plateforme SaaS — Pilotage commercial",
    title: "Toute votre activité, lisible en un regard.",
    cta: "Voir la démo",
  },
  motion: {
    image: "/images/projects/volt-hero.webp",
    position: "center 38%",
    brand: "VOLT",
    links: ["Campagne", "Films", "Studio", "Contact"],
    navCta: "Voir le film",
    kicker: "Campagne motion — Énergie · Mouvement",
    title: "Make it move.",
    cta: "Voir le film",
  },
  design: {
    image: "/images/projects/atelier-kora-hero.webp",
    position: "42% 34%",
    brand: "Atelier Kora",
    links: ["Boutique", "L'atelier", "Sur-mesure", "Journal"],
    navCta: "Panier · 0",
    kicker: "Artisanat & e-commerce — Céramiques, vanneries, bois",
    title: "Façonné à la main, pensé pour durer.",
    cta: "Découvrir la boutique",
  },
};

export function MiniSite({
  site,
  className,
  sizes = "(max-width: 1024px) 100vw, 640px",
  priority = false,
}: {
  site: MiniSiteId;
  className?: string;
  sizes?: string;
  priority?: boolean;
}) {
  const config = MINI_SITES[site];

  return (
    <div className={cn("mini-site", `mini-site--${site}`, className)} aria-hidden="true">
      <Image
        src={config.image}
        alt=""
        fill
        sizes={sizes}
        priority={priority}
        className="mini-site__img"
        style={{ objectPosition: config.position }}
      />
      <div className="mini-site__scrim" />

      <div className="mini-site__nav">
        <span className="mini-site__brand">{config.brand}</span>
        <span className="mini-site__links">
          {config.links.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </span>
        <span className="mini-site__navcta">{config.navCta}</span>
      </div>

      <div className="mini-site__copy">
        <span className="mini-site__kicker">{config.kicker}</span>
        <p className="mini-site__title">{config.title}</p>
        <span className="mini-site__cta">
          {config.cta}
          <i aria-hidden="true">→</i>
        </span>
      </div>
    </div>
  );
}
