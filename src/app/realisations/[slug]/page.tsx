import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/layout/PageHero";
import { PageCta } from "@/components/sections/PageCta";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCover } from "@/components/visuals/ProjectCover";
import { ProjectPreviewVideo } from "@/components/visuals/ProjectPreviewVideo";
import {
  conceptDisclaimer,
  getNextProject,
  getProjectBySlug,
  projects,
} from "@/data/projects";
import { buildBreadcrumbJsonLd, createMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Projet introuvable" };
  }

  return createMetadata({
    title: `${project.title} — ${project.categoryLabel}`,
    description: `${project.pitch} ${project.isConcept ? "Concept de démonstration Creative Lab." : ""}`.trim(),
    path: `/realisations/${project.slug}`,
    socialTitle: `${project.title} — ${project.categoryLabel} | Creative Lab`,
    image: project.heroImage ?? project.coverImage,
    imageWidth: project.heroImage
      ? project.heroImageWidth ?? 1920
      : project.coverImage
        ? 1600
        : 1200,
    imageHeight: project.heroImage
      ? project.heroImageHeight ?? 1080
      : project.coverImage
        ? 1200
        : 630,
    imageAlt: project.heroImageAlt ?? project.coverAlt ?? `${project.title} — ${project.categoryLabel}`,
    type: "article",
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Accueil", path: "/" },
    { name: "Réalisations", path: "/realisations" },
    { name: project.title, path: `/realisations/${project.slug}` },
  ]);

  const hasGallery = Boolean(project.gallery && project.gallery.length > 0);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />

      <article>
        <header
          className={cn(
            "relative isolate overflow-hidden border-b border-bone/10 bg-ink",
            project.heroImage && "project-hero--photo",
          )}
        >
          {project.heroImage ? (
            <>
              <div className="project-hero__media" aria-hidden="true">
                <Image
                  src={project.heroImage}
                  alt=""
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="project-hero__scrim" aria-hidden="true" />
            </>
          ) : (
            <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
              <div className="grid-backdrop absolute inset-0 opacity-70 [mask-image:linear-gradient(to_bottom,black,transparent_92%)]" />
              <div className="absolute right-[-14%] top-[-55%] h-[44rem] w-[44rem] rounded-full bg-lime/[0.12] blur-[130px]" />
            </div>
          )}

          <div
            className={cn(
              "container-lab relative",
              project.heroImage
                ? "flex min-h-[78svh] flex-col pb-12 pt-32 sm:pt-36 lg:min-h-[88svh] lg:pb-16 lg:pt-40"
                : "pb-12 pt-32 sm:pt-36 lg:pb-14 lg:pt-40",
            )}
          >
            <Breadcrumbs
              crumbs={[
                { label: "Accueil", href: "/" },
                { label: "Réalisations", href: "/realisations" },
                { label: project.title },
              ]}
            />

            <div
              className={cn(
                "grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-8",
                project.heroImage ? "mt-auto pt-16" : "mt-8",
              )}
            >
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-3">
                  <span
                    className={
                      project.isConcept
                        ? "inline-flex items-center gap-2 rounded-full border border-lime/30 bg-lime/10 px-3.5 py-1.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.11em] text-accent-ink"
                        : "inline-flex items-center gap-2 rounded-full border border-[#155eef] bg-[#155eef] px-3.5 py-1.5 font-mono text-[0.625rem] font-medium uppercase tracking-[0.11em] text-white"
                    }
                  >
                    <span
                      className={
                        project.isConcept
                          ? "size-1.5 rounded-full bg-lime"
                          : "size-1.5 rounded-full bg-white"
                      }
                      aria-hidden="true"
                    />
                    {project.isConcept ? "Concept de démonstration" : "Réalisation"}
                  </span>
                  <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-sage">
                    {project.categoryLabel}
                  </span>
                </div>

                <h1 className="display-hero mt-6 text-bone">{project.title}</h1>
                <p className="mt-6 max-w-2xl text-[1.08rem] leading-[1.7] text-bone/70">
                  {project.pitch}
                </p>
              </div>

              <div className="lg:col-span-4">
                <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-bone/12 pt-5">
                  <div>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.13em] text-sage">
                      Type de projet
                    </dt>
                    <dd className="mt-1.5 text-[0.875rem] leading-snug text-bone/90">
                      {project.categoryLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.13em] text-sage">
                      Année
                    </dt>
                    <dd className="mt-1.5 text-[0.875rem] text-bone/90">{project.year}</dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.13em] text-sage">
                      Statut
                    </dt>
                    <dd className="mt-1.5 text-[0.875rem] leading-snug text-bone/90">
                      {project.isConcept ? "Concept fictif, non commandité" : "Projet réalisé"}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[0.5625rem] uppercase tracking-[0.13em] text-sage">
                      Disciplines
                    </dt>
                    <dd className="mt-1.5 text-[0.875rem] leading-snug text-bone/90">
                      {project.services.join(" · ")}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </header>

        <section className="relative isolate overflow-hidden bg-ink pt-8 sm:pt-10">
          <div className="container-wide relative">
            <Reveal>
              <div className="mx-auto mb-5 flex max-w-[1280px] flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <h2 className="eyebrow text-sage">L&apos;aperçu</h2>
                <span className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-sage">
                  Défilement du haut jusqu&apos;au pied de page · sans son
                </span>
              </div>
              <div
                className="project-preview-frame mx-auto w-full max-w-[1280px]"
                data-preview-scope
              >
                <ProjectPreviewVideo
                  project={project}
                  mode="auto"
                  className="absolute inset-0"
                  hint="Aperçu du site — défilement jusqu'au pied de page"
                />
              </div>
              <div className="project-preview-caption mx-auto max-w-[1280px]">
                <span>
                  {project.imageCredit ??
                    (project.isConcept
                      ? "Site de démonstration — capture vidéo du défilement complet."
                      : "Site en ligne — capture vidéo du défilement complet.")}
                </span>
                <span>
                  Lecture automatique · {project.isConcept ? "concept fictif" : "projet réel"}
                </span>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="section-pad bg-ink">
          <div className="container-lab">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
              <aside className="lg:col-span-4">
                <div className="lg:sticky lg:top-28">
                  <div className="rounded-[1.6rem] border border-bone/10 bg-bone/[0.03] p-5 sm:p-6">
                    <p className="eyebrow text-sage">
                      <span className="eyebrow-line" />
                      Fiche projet
                    </p>
                    <dl className="mt-5 space-y-4">
                      <div className="flex items-start justify-between gap-4 border-b border-bone/10 pb-4">
                        <dt className="text-[0.8125rem] text-sage">Type</dt>
                        <dd className="text-right text-[0.875rem] text-bone/90">{project.categoryLabel}</dd>
                      </div>
                      <div className="flex items-start justify-between gap-4 border-b border-bone/10 pb-4">
                        <dt className="text-[0.8125rem] text-sage">Année</dt>
                        <dd className="text-right text-[0.875rem] text-bone/90">{project.year}</dd>
                      </div>
                      <div className="flex items-start justify-between gap-4 border-b border-bone/10 pb-4">
                        <dt className="text-[0.8125rem] text-sage">Statut</dt>
                        <dd className="text-right text-[0.875rem] text-bone/90">
                          {project.isConcept ? "Concept de démonstration" : "Projet réalisé"}
                        </dd>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-[0.8125rem] text-sage">Expertises</dt>
                        <dd className="text-right text-[0.875rem] leading-relaxed text-bone/90">
                          {project.services.join(", ")}
                        </dd>
                      </div>
                    </dl>

                    {project.liveUrl ? (
                      <div className="mt-6 border-t border-bone/10 pt-5">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group inline-flex h-11 w-full items-center justify-between gap-3 rounded-full border border-bone/20 px-4 text-[0.8125rem] font-medium text-bone transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-on-accent"
                        >
                          Voir le site en ligne
                          <span
                            className="grid size-7 place-items-center rounded-full bg-bone/10 text-bone transition-colors duration-300 group-hover:bg-on-accent group-hover:text-lime"
                            aria-hidden="true"
                          >
                            <Icon name="arrow-up-right" size={15} />
                          </span>
                        </a>
                      </div>
                    ) : null}

                    <div className="mt-6 border-t border-bone/10 pt-5">
                      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.13em] text-sage">
                        Palette
                      </p>
                      <div className="mt-3 grid grid-cols-4 gap-2">
                        {project.palette.map((color) => (
                          <div key={color.hex}>
                            <span
                              className="block aspect-square w-full rounded-lg border border-bone/15"
                              style={{ backgroundColor: color.hex }}
                              aria-hidden="true"
                            />
                            <span className="mt-1.5 block truncate text-[0.6875rem] text-bone/80">
                              {color.name}
                            </span>
                            <span className="block font-mono text-[0.5rem] uppercase tracking-[0.04em] text-sage">
                              {color.hex}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 border-t border-bone/10 pt-5">
                      <p className="font-mono text-[0.5625rem] uppercase tracking-[0.13em] text-sage">
                        Typographies
                      </p>
                      <p className="mt-2 text-[0.9rem] text-bone/88">{project.typography}</p>
                    </div>
                  </div>

                  <p className="mt-5 text-[0.8125rem] leading-relaxed text-sage">
                    Un projet similaire en tête&nbsp;?{" "}
                    <Link
                      href={`/contact?type=${project.filter === "motion" ? "motion-video" : project.filter === "applications" ? "application" : "site-web"}`}
                      className="link-underline text-bone/85 transition-colors hover:text-accent-ink"
                    >
                      Parlons du vôtre.
                    </Link>
                  </p>
                </div>
              </aside>

              <div className="lg:col-span-7 lg:col-start-6">
                {project.isConcept ? (
                  <Reveal>
                    <div className="rounded-[1.4rem] border border-lime/25 bg-lime/[0.055] p-5 sm:p-6">
                      <p className="flex items-start gap-3 text-[0.9rem] leading-relaxed text-bone/78">
                        <Icon name="sparkle" size={17} className="mt-0.5 shrink-0 text-accent-ink" />
                        <span>
                          <span className="font-medium text-bone">Projet fictif.</span>{" "}
                          {conceptDisclaimer}
                          {project.imageCredit && (
                            <span className="mt-2 block text-[0.8125rem] leading-relaxed text-bone/70">
                              {project.imageCredit}
                            </span>
                          )}
                        </span>
                      </p>
                    </div>
                  </Reveal>
                ) : null}

                <div className="mt-10 space-y-10 lg:mt-12">
                  <Reveal>
                    <h2 className="display-md text-bone">
                      <span className="mr-3 font-mono text-[0.6875rem] align-middle font-medium tracking-[0.12em] text-accent-ink">
                        01
                      </span>
                      Le contexte
                    </h2>
                    <p className="mt-4 text-[1.02rem] leading-[1.82] text-bone/68">{project.context}</p>
                  </Reveal>

                  <Reveal>
                    <h2 className="display-md text-bone">
                      <span className="mr-3 font-mono text-[0.6875rem] align-middle font-medium tracking-[0.12em] text-accent-ink">
                        02
                      </span>
                      L&apos;objectif
                    </h2>
                    <p className="mt-4 text-[1.02rem] leading-[1.82] text-bone/68">{project.objective}</p>
                  </Reveal>

                  <Reveal>
                    <h2 className="display-md text-bone">
                      <span className="mr-3 font-mono text-[0.6875rem] align-middle font-medium tracking-[0.12em] text-accent-ink">
                        03
                      </span>
                      La solution
                    </h2>
                    <p className="mt-4 text-[1.02rem] leading-[1.82] text-bone/68">{project.solution}</p>
                    <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                      {project.solutionPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-3 rounded-[1rem] border border-bone/10 bg-bone/[0.03] p-4 text-[0.9rem] leading-snug text-bone/82"
                        >
                          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-lime/15 text-accent-ink">
                            <Icon name="check" size={12} strokeWidth={2.2} />
                          </span>
                          {point}
                        </li>
                      ))}
                    </ul>
                  </Reveal>

                  {hasGallery && project.gallery ? (
                    <Reveal>
                      <h2 className="display-md text-bone">
                        <span className="mr-3 font-mono text-[0.6875rem] align-middle font-medium tracking-[0.12em] text-accent-ink">
                          04
                        </span>
                        Galerie
                      </h2>
                      <div className="mt-6 grid gap-5 sm:grid-cols-2">
                        {project.gallery.map((item, index) => (
                          <figure
                            key={item.src}
                            className={index === 0 ? "sm:col-span-2" : undefined}
                          >
                            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.3rem] bg-ink-2">
                              <Image
                                src={item.src}
                                alt={item.alt}
                                fill
                                sizes="(max-width: 640px) 100vw, 50vw"
                                className="object-cover"
                              />
                            </div>
                            {item.caption && (
                              <figcaption className="mt-2.5 text-[0.8125rem] text-sage">
                                {item.caption}
                              </figcaption>
                            )}
                          </figure>
                        ))}
                      </div>
                    </Reveal>
                  ) : null}

                  <Reveal>
                    <div className="border-t border-bone/12 pt-8">
                      <p className="eyebrow text-sage">
                        <span className="eyebrow-line" />
                        Ce que ce concept met en avant
                      </p>
                      <div className="mt-5 grid gap-4 sm:grid-cols-3">
                        {project.highlights.map((highlight, index) => (
                          <div key={highlight} className="border-t border-bone/15 pt-4">
                            <span className="font-mono text-[0.625rem] tracking-[0.1em] text-accent-ink">
                              0{index + 1}
                            </span>
                            <p className="mt-2 text-[0.95rem] font-medium leading-snug tracking-[-0.02em] text-bone">
                              {highlight}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </Reveal>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-t border-bone/10 bg-ink-2">
          <div className="container-lab py-12 lg:py-16">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <p className="eyebrow text-sage">
                <span className="eyebrow-line" />
                Concept suivant
              </p>
              <Link
                href="/realisations"
                className="link-arrow inline-flex items-center gap-2 text-sm font-medium text-bone/70 transition-colors hover:text-accent-ink"
              >
                Retour aux réalisations
                <Icon name="arrow-right" size={15} />
              </Link>
            </div>

            <Link
              href={`/realisations/${nextProject.slug}`}
              className="group mt-6 grid items-center gap-6 rounded-[1.75rem] border border-bone/10 bg-ink p-4 transition-colors duration-500 hover:border-lime/35 sm:grid-cols-[240px_1fr_auto] sm:p-5 lg:grid-cols-[320px_1fr_auto] lg:gap-8"
            >
              <div className="relative aspect-[16/11] overflow-hidden rounded-[1.2rem]">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.03]">
                  <ProjectCover
                    project={nextProject}
                    className="h-full w-full"
                    sizes="(max-width: 640px) 100vw, 320px"
                  />
                </div>
              </div>
              <div className="min-w-0 px-1 sm:px-0">
                <p className="font-mono text-[0.625rem] uppercase tracking-[0.12em] text-accent-ink">
                  {nextProject.categoryLabel}
                </p>
                <h2 className="mt-2 text-[clamp(1.9rem,3.4vw,2.9rem)] font-medium leading-[1] tracking-[-0.045em] text-bone transition-colors duration-300 group-hover:text-accent-ink">
                  {nextProject.title}
                </h2>
                <p className="mt-2.5 max-w-md text-[0.95rem] leading-relaxed text-bone/70">
                  {nextProject.tagline}
                </p>
              </div>
              <span
                className="hidden size-14 shrink-0 place-items-center rounded-full bg-lime text-on-accent transition-transform duration-500 group-hover:translate-x-1 sm:grid"
                aria-hidden="true"
              >
                <Icon name="arrow-up-right" size={22} />
              </span>
            </Link>
          </div>
        </section>
      </article>

      <PageCta
        eyebrow="À vous de jouer"
        title={
          <>
            Ce concept vous parle&nbsp;?{" "}
            <span className="serif-accent text-accent-ink">Imaginons le vôtre.</span>
          </>
        }
        description="Vous avez un projet similaire, ou une idée encore différente&nbsp;? Racontez-nous votre contexte et vos objectifs. Nous vous dirons ce que nous pouvons construire — et comment."
        primaryLabel="Discuter d'un projet similaire"
        secondaryLabel="Voir tous les concepts"
        secondaryHref="/realisations"
      />
    </>
  );
}
