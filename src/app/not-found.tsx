import { ButtonLink } from "@/components/ui/ButtonLink";

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[82svh] items-center overflow-hidden bg-ink pb-20 pt-32 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="grid-backdrop absolute inset-0 opacity-60 [mask-image:radial-gradient(75%_75%_at_50%_45%,black,transparent)]" />
        <div className="absolute left-1/2 top-1/2 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime/[0.09] blur-[120px]" />
      </div>

      <div className="container-lab relative text-center">
        <p className="eyebrow justify-center text-accent-ink">Page introuvable</p>
        <p
          aria-hidden="true"
          className="text-stroke-bone mt-4 select-none text-[clamp(6.5rem,21vw,16rem)] font-medium leading-[0.8] tracking-[-0.08em]"
        >
          404
        </p>
        <h1 className="display-lg mx-auto mt-2 max-w-3xl text-bone sm:mt-4">
          Cette page a quitté{" "}
          <span className="serif-accent text-accent-ink">le laboratoire.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-[1rem] leading-relaxed text-bone/65">
          Le lien est peut-être obsolète, ou la page n&apos;a jamais existé. Pas de panique :
          l&apos;essentiel est juste ici.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <ButtonLink href="/" variant="lime" size="lg" className="w-full sm:w-auto">
            Retour à l&apos;accueil
          </ButtonLink>
          <ButtonLink href="/realisations" variant="outline" size="lg" className="w-full sm:w-auto">
            Voir les réalisations
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
