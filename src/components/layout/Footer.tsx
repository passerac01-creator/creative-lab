import Link from "next/link";
import { services } from "@/data/services";
import { footerNav, getMailtoUrl, getWhatsAppUrl, siteConfig } from "@/data/site";
import { Icon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const whatsappUrl = getWhatsAppUrl();
  const mailtoUrl = getMailtoUrl("Demande d'information — Creative Lab");
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-ink-2">
      <div
        className="pointer-events-none absolute -left-40 top-0 size-[28rem] rounded-full bg-lime/[0.055] blur-[120px]"
        aria-hidden="true"
      />
      <div className="container-lab relative">
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20">
          <div className="lg:col-span-5">
            <Logo markSize={32} />
            <p className="mt-6 max-w-sm text-[1.05rem] leading-relaxed text-bone/85">
              {siteConfig.promise}
            </p>
            <Link
              href="/contact"
              className="link-arrow mt-7 inline-flex items-center gap-2 text-sm font-medium text-accent-ink transition-colors hover:text-bone"
            >
              Démarrer mon projet
              <Icon name="arrow-up-right" size={17} />
            </Link>
          </div>

          <nav aria-label="Navigation de pied de page" className="lg:col-span-2">
            <h2 className="eyebrow text-sage">Explorer</h2>
            <ul className="mt-5 space-y-3">
              {footerNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[0.95rem] text-bone/80 transition-colors hover:text-accent-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Nos expertises" className="lg:col-span-2">
            <h2 className="eyebrow text-sage">Expertises</h2>
            <ul className="mt-5 space-y-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.anchor}`}
                    className="text-[0.95rem] text-bone/80 transition-colors hover:text-accent-ink"
                  >
                    {service.navTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="eyebrow text-sage">Contact</h2>
            <p className="mt-5 text-[0.95rem] leading-relaxed text-bone/80">
              Un projet en tête&nbsp;? Écrivez-nous quelques lignes&nbsp;: nous revenons vers vous{" "}
              {siteConfig.responseTime}.
            </p>
            <div className="mt-5 flex flex-col items-start gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-[0.95rem] font-medium text-bone transition-colors hover:text-accent-ink"
              >
                <Icon name="send" size={16} className="text-accent-ink" />
                Formulaire de contact
              </Link>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[0.95rem] text-bone/80 transition-colors hover:text-accent-ink"
                >
                  <Icon name="whatsapp" size={16} className="text-accent-ink" />
                  WhatsApp
                  <span className="sr-only"> (nouvel onglet)</span>
                </a>
              )}
              {mailtoUrl && (
                <a
                  href={mailtoUrl}
                  className="inline-flex items-center gap-2 text-[0.95rem] text-bone/80 transition-colors hover:text-accent-ink"
                >
                  <Icon name="mail" size={16} className="text-accent-ink" />
                  {siteConfig.email}
                </a>
              )}
            </div>
          </div>
        </div>

        <div
          className="select-none overflow-hidden border-t border-bone/10 pb-1 pt-6 sm:pt-8"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 150"
            className="block h-auto w-full"
            role="presentation"
            focusable="false"
          >
            <text x="600" y="118" textAnchor="middle" className="footer-wordmark">
              CREATIVE LAB<tspan className="footer-wordmark-r">®</tspan>
            </text>
          </svg>
        </div>

        <div className="flex flex-col gap-4 border-t border-bone/10 py-6 text-[0.8125rem] text-sage sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Tous droits réservés.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/mentions-legales" className="transition-colors hover:text-bone">
              Mentions légales
            </Link>
            <Link href="/confidentialite" className="transition-colors hover:text-bone">
              Confidentialité
            </Link>
            <a href="#top" className="link-arrow inline-flex items-center gap-1.5 transition-colors hover:text-accent-ink">
              Haut de page
              <Icon name="arrow-up" size={14} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
