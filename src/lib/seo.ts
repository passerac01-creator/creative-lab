import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

type CreateMetadataInput = {
  title: string;
  description: string;
  path: string;
  /** Titre complet pour Open Graph / Twitter (par défaut : titre + — Creative Lab). */
  socialTitle?: string;
  image?: string;
  imageWidth?: number;
  imageHeight?: number;
  imageAlt?: string;
  type?: "website" | "article";
  noIndex?: boolean;
};

export function createMetadata({
  title,
  description,
  path,
  socialTitle,
  image = "/og-image.png",
  imageWidth = 1200,
  imageHeight = 630,
  imageAlt,
  type = "website",
  noIndex = false,
}: CreateMetadataInput): Metadata {
  const fullTitle = socialTitle ?? `${title} — ${siteConfig.name}`;
  const imageUrl = image.startsWith("http") ? image : image;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url: path,
      siteName: siteConfig.name,
      title: fullTitle,
      description,
      images: [
        {
          url: imageUrl,
          width: imageWidth,
          height: imageHeight,
          alt: imageAlt ?? `${siteConfig.name} — ${siteConfig.tagline}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
  };
}

export function buildBreadcrumbJsonLd(
  crumbs: { name: string; path: string }[],
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: crumb.name,
      item: `${siteConfig.url}${crumb.path === "/" ? "" : crumb.path}`,
    })),
  };
}
