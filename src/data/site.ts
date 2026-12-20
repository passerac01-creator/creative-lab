function normalizeWhatsApp(value: string | undefined): string {
  return (value ?? "").replace(/[^\d]/g, "");
}

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
const whatsappNumber = normalizeWhatsApp(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);
const contactEmail = (process.env.NEXT_PUBLIC_CONTACT_EMAIL || "").trim();

export const siteConfig = {
  name: "Creative Lab",
  displayName: "CREATIVE LAB",
  legalName: "Creative Lab",
  tagline: "Studio de création digitale",
  promise:
    "Nous transformons vos idées en expériences digitales qui font grandir votre entreprise.",
  description:
    "Creative Lab est un studio de création digitale : sites web, applications sur mesure, motion design et identité visuelle. Nous transformons vos idées en expériences digitales qui font grandir votre entreprise.",
  url: siteUrl,
  email: contactEmail,
  whatsappNumber,
  whatsappMessage:
    "Bonjour Creative Lab, je souhaite discuter de mon projet digital.",
  responseTime: "sous 1 à 2 jours ouvrés",
  locale: "fr_FR",
  year: 2026,
} as const;

export function getWhatsAppUrl(message?: string): string | null {
  if (!siteConfig.whatsappNumber) return null;
  const text = encodeURIComponent(message ?? siteConfig.whatsappMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

export function getMailtoUrl(subject?: string): string | null {
  if (!siteConfig.email) return null;
  const query = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${siteConfig.email}${query}`;
}

export const mainNav = [
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
] as const;

export const footerNav = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
] as const;
