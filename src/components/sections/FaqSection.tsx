"use client";

import { motion, useReducedMotion } from "motion/react";
import { useState, type ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/icons";
import { Reveal, RevealTitle } from "@/components/ui/Reveal";
import { faqItems, type FaqItem } from "@/data/faq";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

type FaqSectionProps = {
  id?: string;
  eyebrow?: string;
  title?: ReactNode;
  description?: string;
  items?: FaqItem[];
  withSchema?: boolean;
  className?: string;
  showCta?: boolean;
  tone?: "dark" | "light";
};

export function FaqSection({
  id = "faq",
  eyebrow = "Questions fréquentes",
  title,
  description = "Vous ne trouvez pas votre réponse\u00a0? Écrivez-nous\u00a0: nous répondons simplement, sans jargon inutile.",
  items = faqItems,
  withSchema = false,
  className,
  showCta = true,
  tone = "dark",
}: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduce = useReducedMotion();
  const light = tone === "light";

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section
      id={id}
      className={cn(
        "section-pad relative overflow-hidden border-t",
        light ? "on-light border-navy/10 bg-paper text-navy" : "border-bone/10 bg-ink",
        className,
      )}
    >
      {withSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      )}

      <div className="container-lab relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <p className={cn("eyebrow", light ? "text-navy/55" : "text-accent-ink")}>
                  <span className="eyebrow-line" />
                  {eyebrow}
                </p>
                <RevealTitle className="display-lg mt-5">
                  {title ?? (
                    <>
                      Les questions que vous vous posez{" "}
                      <span className={light ? "text-navy/55" : "text-bone/45"}>sûrement.</span>
                    </>
                  )}
                </RevealTitle>
                <p
                  className={cn(
                    "mt-6 max-w-sm text-[0.97rem] leading-relaxed",
                    light ? "text-navy/62" : "text-bone/70",
                  )}
                >
                  {description}
                </p>
                {showCta && (
                  <ButtonLink
                    href="/contact"
                    variant={light ? "navy" : "outline"}
                    size="md"
                    className="mt-7"
                  >
                    Poser ma question
                  </ButtonLink>
                )}
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal delay={0.08}>
              <div className={cn("border-t", light ? "border-navy/12" : "border-bone/12")}>
                {items.map((item, index) => {
                  const isOpen = openIndex === index;
                  const panelId = `${id}-panel-${index}`;
                  const buttonId = `${id}-button-${index}`;
                  return (
                    <div
                      key={item.question}
                      className={cn("border-b", light ? "border-navy/12" : "border-bone/12")}
                    >
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => setOpenIndex(isOpen ? null : index)}
                          className="group flex w-full items-center justify-between gap-5 py-5 text-left sm:gap-8 sm:py-6"
                        >
                          <span
                            className={cn(
                              "text-[1.02rem] font-medium leading-snug tracking-[-0.025em] transition-colors duration-300 sm:text-[1.12rem]",
                              light
                                ? isOpen
                                  ? "text-navy"
                                  : "text-navy/75 group-hover:text-navy"
                                : isOpen
                                  ? "text-bone"
                                  : "text-bone/75 group-hover:text-bone",
                            )}
                          >
                            {item.question}
                          </span>
                          <span
                            className={cn(
                              "grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-400 sm:size-9",
                              isOpen
                                ? "rotate-180 border-lime bg-lime text-on-accent"
                                : light
                                  ? "border-navy/15 text-navy/60 group-hover:border-navy group-hover:text-navy"
                                  : "border-bone/15 text-bone/65 group-hover:border-lime group-hover:text-accent-ink",
                            )}
                            aria-hidden="true"
                          >
                            <Icon name={isOpen ? "minus" : "plus"} size={15} />
                          </span>
                        </button>
                      </h3>

                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        aria-hidden={!isOpen}
                        inert={!isOpen}
                        initial={false}
                        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                        transition={
                          reduce
                            ? { duration: 0 }
                            : { height: { duration: 0.42, ease: EASE }, opacity: { duration: 0.25 } }
                        }
                        className="overflow-hidden"
                      >
                        <p
                          className={cn(
                            "max-w-2xl pb-6 pr-6 text-[0.94rem] leading-[1.72] sm:pr-12",
                            light ? "text-navy/64" : "text-bone/64",
                          )}
                        >
                          {item.answer}
                        </p>
                      </motion.div>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
