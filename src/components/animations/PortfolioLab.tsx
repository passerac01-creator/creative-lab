"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import {
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { projects, type Project } from "@/data/projects";
import {
  portfolioAnimations,
  type PortfolioAnimation,
  type PortfolioAnimationKey,
} from "@/data/portfolio-animations";
import { LogoMark, LogoWordmark } from "@/components/ui/Logo";
import { Icon } from "@/components/ui/icons";

/* ────────────────────────────────────────────────────────────────
   Données : 10 séquences de 3 réalisations pour varier les images
   ──────────────────────────────────────────────────────────────── */

const projectsBySlug = new Map(projects.map((project) => [project.slug, project]));

const demoSequences: string[][] = [
  ["maison-elea", "maison-baobab", "atelier-kora"],
  ["maison-baobab", "atelier-kora", "terra-nova"],
  ["atelier-kora", "terra-nova", "pilot"],
  ["terra-nova", "pilot", "volt"],
  ["pilot", "volt", "maison-elea"],
  ["volt", "maison-elea", "maison-baobab"],
  ["maison-elea", "terra-nova", "pilot"],
  ["maison-baobab", "volt", "atelier-kora"],
  ["atelier-kora", "maison-elea", "volt"],
  ["volt", "terra-nova", "maison-baobab"],
];

function getSlides(index: number): Project[] {
  return demoSequences[index % demoSequences.length]
    .map((slug) => projectsBySlug.get(slug))
    .filter((project): project is Project => Boolean(project));
}

/* ────────────────────────────────────────────────────────────────
   Moteur visuel : calcule les styles d'une diapositive pour une
   position continue (0 → 2) sur les trois réalisations.
   ──────────────────────────────────────────────────────────────── */

type Visual = {
  opacity: number;
  /** Translation verticale en % de la hauteur de la scène. */
  ty: number;
  scale: number;
  rotateX: number;
  blur: number;
  brightness: number;
  clipTop: number;
  clipBottom: number;
  imageY: number;
  imageScale: number;
  textY: number;
  textOpacity: number;
  /** Rayon des quatre coins de la carte (px). */
  radius: number;
};

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

function computeVisual(
  key: PortfolioAnimationKey,
  index: number,
  total: number,
  rawPosition: number,
  reduce: boolean,
): Visual {
  const position = clamp(rawPosition, 0, total - 1);
  const rawEnter = index === 0 ? 1 : position - (index - 1);
  const rawExit = index === total - 1 ? 0 : position - index;
  const enterRaw = clamp(rawEnter);
  const exitRaw = clamp(rawExit);
  const enter = index === 0 ? 1 : smooth(enterRaw);
  const exit = index === total - 1 ? 0 : smooth(exitRaw);
  const isFirst = index === 0;
  const isLast = index === total - 1;

  const v: Visual = {
    opacity: 1,
    ty: 0,
    scale: 1,
    rotateX: 0,
    blur: 0,
    brightness: 1,
    clipTop: 0,
    clipBottom: 0,
    imageY: 0,
    imageScale: 1.03,
    textY: 0,
    textOpacity: 1,
    radius: 0,
  };

  // Mouvement réduit : simple fondu croisé sans déplacement ni flou.
  if (reduce) {
    v.opacity = enter * (1 - exit);
    v.imageScale = 1.03;
    return v;
  }

  switch (key) {
    /* 01 — Fondu croisé vertical doux */
    case "crossfade": {
      v.opacity = enter * (1 - exit);
      v.ty = (isFirst ? 0 : (1 - enter) * 5) - exit * 4.5;
      v.scale = 1 + (isFirst ? 0 : (1 - enter) * 0.018) - exit * 0.014;
      v.brightness = 1 - exit * 0.1;
      v.imageScale = 1.045 + (isFirst ? 0 : (1 - enter) * 0.02) + exit * 0.015;
      v.textY = (1 - enter) * 14 - exit * 10;
      v.textOpacity = enter * (1 - exit);
      break;
    }

    /* 02 — Rideau descendant : révélation haut → bas */
    case "curtain": {
      v.clipBottom = isFirst ? 0 : (1 - enter) * 100;
      v.scale = 1 - exit * 0.025;
      v.ty = -exit * 1.5;
      v.brightness = 1 - exit * 0.32;
      v.imageScale = 1.045 + (isFirst ? 0 : (1 - enter) * 0.02) + exit * 0.012;
      v.textY = -exit * 8;
      break;
    }

    /* 03 — Ouverture centrale : le volet s'ouvre du centre vers les bords */
    case "center": {
      v.clipTop = isFirst ? 0 : (1 - enter) * 50;
      v.clipBottom = isFirst ? 0 : (1 - enter) * 50;
      v.scale = 1 - exit * 0.03;
      v.ty = -exit * 1.5;
      v.brightness = 1 - exit * 0.32;
      v.imageScale = 1.045 + (isFirst ? 0 : (1 - enter) * 0.02) + exit * 0.015;
      v.textY = -exit * 8;
      break;
    }

    /* 04 — Volet 3D : cartes opaques empilées révélées une à une,
       sans aucun fondu ; la carte entrante porte une ombre sur la précédente. */
    case "flip": {
      v.opacity = 1;
      // La nouvelle carte monte du bas avec un léger volet 3D ; la précédente
      // reste opaque derrière, recule (scale .94) et s'arrondit comme une carte.
      v.ty = isFirst ? 0 : (1 - enter) * 104;
      v.rotateX = isFirst ? 0 : (1 - enter) * 8;
      v.scale = (isFirst ? 1 : 0.985 + enter * 0.015) - exit * 0.06;
      // Les quatre coins sont arrondis pendant tout le mouvement : la carte
      // entrante comme la précédente qui recule dans la pile.
      v.radius =
        (isFirst ? 0 : (1 - enter) * 30) + (isLast ? 0 : exit * 28);
      v.imageScale = 1.045;
      v.textY = 0;
      v.textOpacity = 1;
      break;
    }

    /* 05 — Pile en profondeur : la feuille monte du bas, coins arrondis */
    case "depth": {
      v.ty = (isFirst ? 0 : (1 - enter) * 104) - exit * 7;
      v.scale =
        (isFirst ? 1 : 0.955 + enter * 0.045) - exit * 0.085;
      v.brightness =
        1 - exit * 0.48 - (isFirst ? 0 : (1 - enter) * 0.12);
      v.blur = exit * 2.2;
      v.radius = isFirst ? 0 : (1 - enter) * 30;
      v.imageScale = 1.05;
      v.textY = isFirst ? 0 : (1 - enter) * 10;
      break;
    }

    /* 06 — Parallaxe verticale : glissement + contre-parallaxe d'image */
    case "parallax": {
      v.ty = isFirst ? 0 : (1 - enter) * 100;
      v.imageScale =
        1.025 + (isFirst ? 0 : (1 - enter) * 0.135) + exit * 0.06;
      v.imageY = (isFirst ? 0 : (1 - enter) * 8) - exit * 6;
      v.brightness = 1 - exit * 0.36;
      v.textY = isFirst ? 0 : (1 - enter) * 24;
      v.textOpacity = isFirst
        ? 1
        : smooth(clamp(rawEnter * 1.3 - 0.1));
      break;
    }

    /* 07 — Flou focal : fondu + flou croisé */
    case "blur": {
      v.opacity = enter * (1 - exit);
      v.ty = (isFirst ? 0 : (1 - enter) * 5.5) - exit * 4.5;
      v.scale = 1 + (isFirst ? 0 : (1 - enter) * 0.02) - exit * 0.01;
      v.blur = (isFirst ? 0 : (1 - enter) * 7) + exit * 7;
      v.brightness =
        1 - exit * 0.16 - (isFirst ? 0 : (1 - enter) * 0.05);
      v.imageScale =
        1.04 + (isFirst ? 0 : (1 - enter) * 0.015) + exit * 0.015;
      v.textY = (1 - enter) * 16 - exit * 12;
      v.textOpacity = enter * (1 - exit);
      break;
    }

    /* 08 — Zoom traversée */
    case "zoom": {
      v.opacity = enter * (1 - exit);
      v.scale = (isFirst ? 1 : 0.86 + enter * 0.14) + exit * 0.12;
      v.ty = (isFirst ? 0 : (1 - enter) * 7) - exit * 3;
      v.brightness = 1 - exit * 0.22;
      v.imageScale = 1.045;
      const textIn = isFirst
        ? 1
        : smooth(clamp((enterRaw - 0.2) / 0.8));
      v.textY = (1 - textIn) * 20 - exit * 10;
      v.textOpacity = textIn * (1 - exit);
      break;
    }

    /* 09 — Glissement élastique (la progression reçoit un ressort en amont) */
    case "elastic": {
      const elasticEnter = isFirst ? 1 : clamp(rawEnter, -0.03, 1.06);
      const elasticExit = isLast ? 0 : clamp(rawExit, -0.03, 1.06);
      v.ty =
        (isFirst ? 0 : (1 - elasticEnter) * 100) -
        (isLast ? 0 : elasticExit * 35);
      v.scale = 1 - clamp(elasticExit) * 0.035;
      v.brightness = 1 - clamp(elasticExit) * 0.38;
      v.imageScale = 1.04;
      v.textY = isFirst ? 0 : Math.max(0, 1 - clamp(elasticEnter)) * 12;
      break;
    }

    /* 10 — Révélation en cascade : image bas → haut, texte retardé */
    case "cascade": {
      v.clipTop = isFirst ? 0 : (1 - enter) * 100;
      v.scale = 1 - exit * 0.035;
      v.ty = -exit * 1.5;
      v.brightness = 1 - exit * 0.36;
      v.imageScale = 1.045 + (isFirst ? 0 : (1 - enter) * 0.02) + exit * 0.012;
      const textIn = isFirst
        ? 1
        : smooth(clamp((rawEnter - 0.32) / 0.68));
      v.textOpacity = textIn * (1 - clamp(exit * 1.35));
      v.textY = (1 - textIn) * 30 - exit * 14;
      break;
    }
  }

  return v;
}

/* ────────────────────────────────────────────────────────────────
   Une diapositive (réalisation) animée directement en DOM pour
   rester fluide : 30 diapositives potentielles, 1 à 2 actives.
   ──────────────────────────────────────────────────────────────── */

function LabSlide({
  project,
  index,
  total,
  variant,
  progress,
  reduce,
  active,
  priority,
}: {
  project: Project;
  index: number;
  total: number;
  variant: PortfolioAnimationKey;
  progress: MotionValue<number>;
  reduce: boolean;
  active: boolean;
  priority: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLDivElement>(null);
  const metaRef = useRef<HTMLDivElement>(null);
  // Photos d'ambiance des concepts : sans texte incrusté, elles laissent
  // toute la lisibilité aux mouvements testés (les captures vidéo seront
  // conservées dans l'intégration finale de /realisations).
  const imageSrc =
    project.heroImage ?? project.previewPoster ?? project.coverImage ?? "";
  const imageAlt =
    project.heroImageAlt ??
    project.previewPosterAlt ??
    `Aperçu du site ${project.title}`;

  useEffect(() => {
    const root = rootRef.current;
    const media = mediaRef.current;
    const meta = metaRef.current;
    if (!root || !media || !meta || !active) return;

    const apply = (rawPosition: number) => {
      const v = computeVisual(variant, index, total, rawPosition, reduce);
      root.style.opacity = v.opacity.toFixed(3);
      root.style.transform = `translate3d(0, ${v.ty.toFixed(3)}%, 0) scale(${v.scale.toFixed(4)}) rotateX(${v.rotateX.toFixed(3)}deg)`;
      root.style.filter =
        v.blur > 0.02 || v.brightness < 0.998
          ? `blur(${v.blur.toFixed(2)}px) brightness(${v.brightness.toFixed(3)})`
          : "none";
      root.style.clipPath =
        v.clipTop > 0.01 || v.clipBottom > 0.01
          ? `inset(${v.clipTop.toFixed(2)}% 0 ${v.clipBottom.toFixed(2)}% 0)`
          : "none";
      root.style.borderRadius =
        v.radius > 0.1 ? `${v.radius.toFixed(1)}px` : "0px";
      media.style.transform = `translate3d(0, ${v.imageY.toFixed(3)}%, 0) scale(${v.imageScale.toFixed(4)})`;
      meta.style.transform = `translate3d(0, ${v.textY.toFixed(2)}px, 0)`;
      meta.style.opacity = v.textOpacity.toFixed(3);

      const current = Math.round(clamp(rawPosition, 0, total - 1));
      root.setAttribute("aria-hidden", index === current ? "false" : "true");
    };

    apply(progress.get());
    const unsubscribe = progress.on("change", apply);
    return () => unsubscribe();
  }, [progress, variant, index, total, reduce, active]);

  return (
    <div
      ref={rootRef}
      className={`lab-slide lab-slide--${variant}`}
      style={{ opacity: index === 0 ? 1 : 0, zIndex: index + 1 }}
      aria-hidden={index === 0 ? "false" : "true"}
    >
      <div className="lab-slide__media">
        <div ref={mediaRef} className="lab-slide__media-inner">
          {imageSrc ? (
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              sizes="(max-width: 1320px) 92vw, 1248px"
              priority={priority}
              className="lab-slide__img"
              draggable={false}
            />
          ) : null}
        </div>
        <div className="lab-slide__shade" aria-hidden="true" />

        {/* Même style de carte que le portfolio : badges sur l'image,
            flèche bleue en bas à droite, textes sous l'image. */}
        <span className="lab-slide__badge lab-slide__badge--concept">
          <i aria-hidden="true" />
          Concept
        </span>
        <span className="lab-slide__badge lab-slide__badge--index">
          {project.index}
        </span>
        <span className="lab-slide__arrow" aria-hidden="true">
          <Icon name="arrow-up-right" size={20} />
        </span>
      </div>

      <div ref={metaRef} className="lab-slide__meta">
        <div className="lab-slide__meta-main">
          <p className="lab-slide__cat">{project.categoryLabel}</p>
          <h3 className="lab-slide__title">{project.title}</h3>
          <p className="lab-slide__tagline">{project.tagline}</p>
        </div>
        <div className="lab-slide__meta-side" aria-hidden="true">
          <span>Concept</span>
          <span>{project.year}</span>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────
   Une proposition : intro + piste de scroll (250 svh) + scène collante
   ──────────────────────────────────────────────────────────────── */

function AnimationDemo({
  animation,
  index,
}: {
  animation: PortfolioAnimation;
  index: number;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion() ?? false;
  const slides = getSlides(index);

  // Progression 0 → 2 avec temps de pause sur chaque site et transitions
  // réparties : 12 % plateau, 33 % transition, 11 % plateau, 33 %, 11 %.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  const position = useTransform(
    scrollYProgress,
    [0, 0.12, 0.45, 0.56, 0.89, 1],
    [0, 0, 1, 1, 2, 2],
  );
  const springPosition = useSpring(position, {
    stiffness: 110,
    damping: 14,
    mass: 0.55,
  });
  const near = useInView(trackRef, { margin: "70% 0px 70% 0px" });
  const slideProgress =
    animation.key === "elastic" && !reduce ? springPosition : position;

  return (
    <section
      id={animation.id}
      className="lab-demo"
      aria-labelledby={`${animation.id}-title`}
    >
      <div className="lab-demo__intro">
        <div className="lab-demo__intro-inner">
          <p className="lab-demo__num">
            <span>{animation.number}</span> / 10 — Proposition
          </p>
          <h2 id={`${animation.id}-title`} className="lab-demo__title">
            {animation.name}
          </h2>
          <p className="lab-demo__desc">{animation.description}</p>
          <ul className="lab-demo__tags" aria-label="Caractéristiques">
            {animation.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        </div>
      </div>

      <div ref={trackRef} className="lab-track" data-demo={animation.id}>
        <div className="lab-pin">
          <div className="lab-pin__inner">
            <div className="lab-stage__bar">
              <span className="lab-stage__badge">
                <i aria-hidden="true" />
                Démo {animation.number} / 10 · {animation.name}
              </span>
              <div className="lab-stage__links">
                <span className="lab-stage__hint" aria-hidden="true">
                  Défilez pour enchaîner <span aria-hidden="true">↓</span>
                </span>
                <a className="lab-stage__back" href="#sommaire">
                  ↑ Sommaire
                </a>
              </div>
            </div>

            <div
              className={`lab-stage${near ? " is-near" : ""}`}
              role="group"
              aria-roledescription="démonstration de transition verticale"
              aria-label={`Démo ${animation.number} : ${animation.name}. ${slides.map((slide) => slide.title).join(", puis ")}.`}
            >
              {slides.map((project, slideIndex) => (
                <LabSlide
                  key={project.slug}
                  project={project}
                  index={slideIndex}
                  total={slides.length}
                  variant={animation.key}
                  progress={slideProgress}
                  reduce={reduce}
                  active={near}
                  priority={index === 0 && slideIndex === 0}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────
   Page de prévisualisation
   ──────────────────────────────────────────────────────────────── */

export function PortfolioLab() {
  const reduce = useReducedMotion() ?? false;

  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("anim-lab-open");
    return () => root.classList.remove("anim-lab-open");
  }, []);

  return (
    <div className="anim-lab">
      <header className="lab-top">
        <Link href="/" className="lab-brand">
          <LogoMark size={28} />
          <LogoWordmark className="lab-brand__name" />
          <span className="sr-only">Creative Lab</span>
          <span className="lab-brand__tag">Labo d&apos;animations</span>
        </Link>
        <Link href="/realisations" className="lab-top__link">
          Voir /realisations <span aria-hidden="true">→</span>
        </Link>
      </header>

      <section className="lab-hero" id="sommaire">
        <p className="lab-kicker">
          Réalisations · Prévisualisation · 10 propositions
        </p>
        <h1 className="lab-h1">
          Dix façons de faire défiler{" "}
          <em>vos réalisations.</em>
        </h1>
        <p className="lab-lead">
          Une seule réalisation occupe la largeur du bloc de texte — pas le
          plein écran — avec ses quatre coins arrondis. Au scroll, elle
          laisse place à la suivante par une transition verticale, puis
          ainsi de suite. La proposition <strong>04 — Volet 3D</strong> a
          été retenue et intégrée aux réalisations du site&nbsp;; les neuf
          autres pistes restent consultables ici pour référence.
        </p>

        <div className="lab-guide">
          <span className="lab-guide__label">Comment tester</span>
          <p>
            Faites défiler la page dans chaque bloc&nbsp;: chaque démo
            enchaîne trois réalisations, de la première à la troisième. Le
            labo utilise les photos des concepts en plein cadre pour isoler
            les mouvements&nbsp;; les captures vidéo seront conservées dans
            l&apos;intégration finale. Les raccourcis ci-dessous mènent
            directement à chaque bloc.
          </p>
        </div>

        {reduce ? (
          <p className="lab-note">
            Mouvement réduit détecté sur votre appareil&nbsp;: les transitions
            sont simplifiées en fondu.
          </p>
        ) : null}

        <nav className="lab-nav" aria-label="Les 10 propositions d'animation">
          {portfolioAnimations.map((animation) => (
            <a
              key={animation.id}
              href={`#${animation.id}`}
              className="lab-nav__item"
            >
              <span className="lab-nav__num">{animation.number}</span>
              <span className="lab-nav__name">{animation.name}</span>
            </a>
          ))}
        </nav>

        <p className="lab-footnote">
          → 04 — Volet 3D retenu et intégré sur l&apos;accueil et /realisations.
        </p>
      </section>

      <div>
        {portfolioAnimations.map((animation, index) => (
          <AnimationDemo
            key={animation.id}
            animation={animation}
            index={index}
          />
        ))}
      </div>

      <div className="lab-end">
        <a href="#sommaire">↑ Revenir au sommaire</a>
        <Link href="/realisations">← Voir la page Réalisations actuelle</Link>
      </div>
    </div>
  );
}
