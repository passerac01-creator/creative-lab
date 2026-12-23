import type { CSSProperties, ReactNode } from "react";
import { BlockGrid } from "@/components/ui/BlockGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/icons";
import { HeroStage } from "@/components/visuals/HeroStage";

const tickerItems = [
  "Création web",
  "Applications & SaaS",
  "Motion design & vidéo",
  "Identité visuelle",
  "UI/UX design",
  "Sites e-commerce",
  "Films publicitaires",
];

const assurances = [
  "Design sur mesure",
  "Développement maîtrisé",
  "Accompagnement de A à Z",
];

function TickerGroup() {
  return (
    <div className="flex shrink-0 items-center">
      {tickerItems.map((item) => (
        <span key={item} className="flex shrink-0 items-center">
          <span className="px-6 text-[0.8125rem] font-medium uppercase tracking-[0.08em] text-bone/70 sm:px-8 sm:text-sm">
            {item}
          </span>
          <span className="text-accent-ink" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </div>
  );
}

function HeroLine({ index, children }: { index: number; children: ReactNode }) {
  return (
    <span className="hero-line">
      <span className="hero-line__rise" style={{ "--i": index } as CSSProperties}>
        {children}
      </span>
    </span>
  );
}

export function Hero() {
  return (
    <section className="hero relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      <div className="hero-bg pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="hero-bg-grid absolute inset-0" />
        <BlockGrid className="hero-bg-blocks absolute inset-0 h-full w-full" />
        <div className="hero-bg-glow absolute right-[-18%] top-[-22%] h-[78vw] w-[78vw] rounded-full sm:right-[-12%] sm:top-[-28%] lg:h-[58vw] lg:w-[58vw]" />
        <div className="hero-bg-glow-b absolute bottom-[-25%] left-[-20%] h-[55vw] w-[55vw] rounded-full" />
        <div className="hero-vline absolute bottom-0 left-[6.5%] top-0 hidden w-px xl:block" />
        <div className="hero-vline absolute bottom-0 right-[6.5%] top-0 hidden w-px xl:block" />
      </div>

      <div className="container-lab relative z-10 flex flex-1 items-center pb-8 pt-24 sm:pt-28 lg:pb-10 lg:pt-[7.6rem]">
        <div className="grid w-full items-center gap-y-12 lg:grid-cols-12 lg:gap-x-6 xl:gap-x-8">
          <div className="relative z-10 lg:col-span-7 lg:pr-2 xl:pr-6">
            <h1 className="hero-title">
              <span className="sr-only">
                Vos idées méritent plus qu&apos;une simple présence digitale.
              </span>
              <span aria-hidden="true" className="block lg:hidden">
                <HeroLine index={0}>
                  Vos <em className="serif-accent text-accent-ink">idées</em>
                </HeroLine>
                <HeroLine index={1}>méritent plus</HeroLine>
                <HeroLine index={2}>qu&apos;une simple</HeroLine>
                <HeroLine index={3}>
                  <span className="text-bone/45">présence</span>
                </HeroLine>
                <HeroLine index={4}>
                  digitale<span className="text-accent-ink">.</span>
                </HeroLine>
              </span>
              <span aria-hidden="true" className="hidden lg:block">
                <HeroLine index={0}>
                  Vos <em className="serif-accent text-accent-ink">idées</em>
                </HeroLine>
                <HeroLine index={1}>méritent plus</HeroLine>
                <HeroLine index={2}>qu&apos;une simple</HeroLine>
                <HeroLine index={3}>
                  <span className="text-bone/45">présence</span> digitale
                  <span className="text-accent-ink">.</span>
                </HeroLine>
              </span>
            </h1>

            <p
              className="enter-up mt-5 max-w-[35rem] text-[1.0625rem] leading-[1.65] text-bone/70 sm:mt-6 sm:text-[1.15rem] lg:max-w-[28rem] xl:max-w-[33rem]"
              style={{ "--enter-delay": "0.42s" } as CSSProperties}
            >
              Nous concevons des sites web, des applications et des expériences visuelles qui
              transforment votre ambition en réalité.
            </p>

            <div
              className="enter-up mt-6 flex flex-col gap-3 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ "--enter-delay": "0.54s" } as CSSProperties}
            >
              <ButtonLink href="/contact" variant="lime" size="lg" className="w-full sm:w-auto">
                Démarrer mon projet
              </ButtonLink>
              <ButtonLink
                href="/realisations"
                variant="outline"
                size="lg"
                icon="arrow-right"
                className="w-full sm:w-auto"
              >
                Explorer nos réalisations
              </ButtonLink>
            </div>

            <ul
              className="enter-up mt-6 flex flex-wrap gap-x-6 gap-y-2.5 text-[0.8125rem] text-sage sm:mt-8 sm:gap-x-7"
              style={{ "--enter-delay": "0.66s" } as CSSProperties}
            >
              {assurances.map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <span className="grid size-4 place-items-center rounded-full bg-lime/15 text-accent-ink">
                    <Icon name="check" size={11} strokeWidth={2.2} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative lg:col-span-5">
            <div
              className="enter-right relative mx-auto w-full max-w-[34rem] lg:max-w-none"
              style={{ "--enter-delay": "0.18s" } as CSSProperties}
            >
              <HeroStage />
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-auto overflow-hidden border-y border-bone/10 bg-ink/55 py-4 backdrop-blur-sm sm:py-5">
        <div className="marquee" style={{ "--marquee-duration": "42s" } as CSSProperties} aria-hidden="true">
          <TickerGroup />
          <TickerGroup />
        </div>
      </div>
    </section>
  );
}
