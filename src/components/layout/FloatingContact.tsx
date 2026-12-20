"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { getMailtoUrl, getWhatsAppUrl, siteConfig } from "@/data/site";
import { Icon } from "@/components/ui/icons";

export function FloatingContact() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduce = useReducedMotion();

  const whatsappUrl = getWhatsAppUrl();
  const mailtoUrl = getMailtoUrl("Bonjour Creative Lab, je souhaite discuter de mon projet.");

  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  if (pathname === "/contact") return null;

  return (
    <div ref={rootRef} className="floating-contact fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 sm:bottom-5 sm:right-5 lg:hidden">
      <AnimatePresence>
        {open && (
          <motion.div
            id="floating-contact-panel"
            role="dialog"
            aria-label="Options de contact"
            className="absolute bottom-[calc(100%+0.75rem)] right-0 w-[min(20.5rem,calc(100vw-2rem))] overflow-hidden rounded-[1.5rem] border border-bone/15 bg-ink-2/95 p-5 shadow-[0_28px_80px_rgba(0,0,0,0.55)] backdrop-blur-xl"
            initial={reduce ? false : { opacity: 0, y: 14, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-accent-ink">
                  <span className="pulse-dot" aria-hidden="true" />
                  Un projet en tête&nbsp;?
                </p>
                <p className="mt-3 text-[1.05rem] font-medium leading-snug tracking-[-0.02em] text-bone">
                  Racontez-nous votre idée. On vous répond {siteConfig.responseTime}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setOpen(false);
                  buttonRef.current?.focus();
                }}
                className="-mr-1 -mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-bone/10 text-sage transition-colors hover:border-lime hover:text-accent-ink"
                aria-label="Fermer les options de contact"
              >
                <Icon name="close" size={16} />
              </button>
            </div>

            <div className="mt-5 flex flex-col gap-2">
              <Link
                href="/contact"
                className="group flex items-center justify-between gap-3 rounded-xl bg-lime px-4 py-3.5 text-sm font-medium text-on-accent transition-colors hover:bg-bone hover:text-ink"
                onClick={() => setOpen(false)}
              >
                <span className="flex items-center gap-2.5">
                  <Icon name="send" size={17} />
                  Décrire mon projet
                </span>
                <Icon
                  name="arrow-up-right"
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-3 rounded-xl border border-bone/12 bg-bone/[0.04] px-4 py-3.5 text-sm text-bone transition-colors hover:border-lime/50 hover:bg-bone/[0.07]"
                  onClick={() => setOpen(false)}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name="whatsapp" size={17} className="text-accent-ink" />
                    Écrire sur WhatsApp
                  </span>
                  <span className="sr-only"> (nouvel onglet)</span>
                  <Icon name="arrow-up-right" size={16} className="text-sage" />
                </a>
              )}

              {mailtoUrl && (
                <a
                  href={mailtoUrl}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-bone/12 bg-bone/[0.04] px-4 py-3.5 text-sm text-bone transition-colors hover:border-lime/50 hover:bg-bone/[0.07]"
                  onClick={() => setOpen(false)}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name="mail" size={17} className="text-accent-ink" />
                    Envoyer un e-mail
                  </span>
                  <Icon name="arrow-up-right" size={16} className="text-sage" />
                </a>
              )}
            </div>

            <p className="mt-4 text-xs leading-relaxed text-sage">
              Pas de discours commercial. Juste une première conversation utile.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="floating-contact-panel"
        aria-label={open ? "Fermer les options de contact" : "Ouvrir les options de contact"}
        onClick={() => setOpen((value) => !value)}
        className="group flex size-13 items-center justify-center gap-2.5 rounded-full border border-transparent bg-lime p-0 text-on-accent shadow-[0_14px_45px_rgba(0,0,0,0.45),0_0_0_1px_rgba(21,94,239,0.3)] transition-all duration-300 hover:bg-bone hover:text-ink active:scale-[0.97] sm:h-14 sm:w-auto sm:justify-start sm:gap-3 sm:pl-5 sm:pr-1.5"
      >
        <span className="relative grid size-6 place-items-center" aria-hidden="true">
          {open ? <Icon name="close" size={21} /> : <Icon name="chat" size={21} />}
        </span>
        <span className="hidden text-sm font-semibold tracking-[-0.01em] sm:inline">
          {open ? "Fermer" : "Un projet\u00a0?"}
        </span>
        <span
          className="hidden size-10 place-items-center rounded-full bg-on-accent text-lime transition-transform duration-500 group-hover:rotate-90 sm:grid sm:size-11"
          aria-hidden="true"
        >
          <Icon name={open ? "minus" : "arrow-up-right"} size={18} />
        </span>
      </button>
    </div>
  );
}
