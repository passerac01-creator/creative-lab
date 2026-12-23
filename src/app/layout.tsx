import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./mockups.css";
import "./visuals.css";
import "./sections.css";
import "./people.css";
import "./showcase.css";
import "./animations.css";
import "./blocks.css";
import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { LanguageTranslator } from "@/components/i18n/LanguageTranslator";
import { Providers } from "@/components/Providers";
import { services } from "@/data/services";
import { siteConfig } from "@/data/site";
import { absoluteUrl } from "@/lib/utils";

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  style: "normal",
  display: "swap",
  fallback: ["Arial", "Helvetica Neue", "sans-serif"],
});

const instrumentSerif = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-latin-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-latin-italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  adjustFontFallback: false,
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  style: "normal",
  display: "swap",
  fallback: ["Consolas", "monospace"],
});

const homeTitle = "Creative Lab — Studio de création digitale, sites web, applications & motion design";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: homeTitle,
    template: "%s — Creative Lab",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Création web",
    "Développement web",
    "Application web",
    "Application mobile",
    "Logiciel métier",
    "SaaS",
    "Motion design",
    "Production audiovisuelle",
    "Vidéo publicitaire",
    "Identité visuelle",
    "UI/UX design",
    "Agence digitale",
    "Studio de création digitale",
    "Creative Lab",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: "/",
    siteName: siteConfig.name,
    title: homeTitle,
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Creative Lab — Vos idées méritent plus qu'une simple présence digitale.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#F4F8FD",
};

// Thème clair par défaut sur tous les systèmes et appareils ; le thème sombre
// n'est appliqué que si l'utilisateur l'a explicitement choisi précédemment.
const themeInitScript = `(function(){try{var t=localStorage.getItem("creative-lab-theme");var d=document.documentElement;var dark=t==="dark";d.dataset.theme=dark?"dark":"light";d.style.colorScheme=dark?"dark":"light";var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",dark?"#080B0A":"#F4F8FD");}catch(e){}})();`;

// Détection de la langue AVANT le premier rendu : français si le navigateur/système
// est en français, anglais pour l'anglais et toutes les autres langues (défaut).
const langInitScript = `(function(){try{var l=(navigator.languages&&navigator.languages.length?navigator.languages[0]:navigator.language)||"en";var lang=/^fr(?:-|$)/i.test(String(l))?"fr":"en";var d=document.documentElement;d.lang=lang;d.setAttribute("data-lang",lang);if(lang==="en")d.classList.add("i18n-pending");}catch(e){}})();`;

const jsonLdOrganization = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.name,
  url: siteConfig.url,
  description: siteConfig.description,
  slogan: siteConfig.promise,
  image: absoluteUrl("/og-image.png"),
  logo: absoluteUrl("/icon.svg"),
  priceRange: "Sur devis",
  knowsAbout: services.map((service) => service.title),
  areaServed: {
    "@type": "Place",
    name: "International (francophone)",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Expertises Creative Lab",
    itemListElement: services.map((service) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: service.title,
        description: service.intro,
        url: absoluteUrl(`/services#${service.anchor}`),
      },
    })),
  },
};

const jsonLdWebsite = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  inLanguage: "fr-FR",
  publisher: { "@id": `${siteConfig.url}/#organization` },
};

function serializeJsonLd(value: unknown) {
  return JSON.stringify(value).replace(/</g, "\\u003c");
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      data-lang="fr"
      data-theme="light"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: langInitScript }} />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <LanguageTranslator />
        <noscript>
          <style>{`html.i18n-pending body { visibility: visible !important; } [data-reveal], .process-progress-fill, .deal { opacity: 1 !important; transform: none !important; clip-path: none !important; } .hs-float-a { transform: rotate(-2.4deg); } .hs-float-b { transform: rotate(2deg); } .hs-float-c { transform: rotate(-4deg); }`}</style>
        </noscript>
        <a
          href="#contenu"
          className="sr-only z-[100] rounded-full bg-lime px-5 py-3 text-sm font-semibold text-on-accent focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Aller au contenu principal
        </a>
        <span id="top" className="absolute left-0 top-0" aria-hidden="true" />
        <div className="site-grain noise-layer" aria-hidden="true" />
        <Providers>
          <Header />
          <main id="contenu">{children}</main>
          <Footer />
          <FloatingContact />
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdOrganization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLdWebsite) }}
        />
      </body>
    </html>
  );
}
