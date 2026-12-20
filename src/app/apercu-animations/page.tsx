import type { Metadata } from "next";
import { PortfolioLab } from "@/components/animations/PortfolioLab";

export const metadata: Metadata = {
  title: "Labo d'animations — Réalisations",
  description:
    "Laboratoire privé : dix propositions de transition verticale entre les réalisations. La 04 — Volet 3D a été retenue et intégrée sur le site.",
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
};

export default function ApercuAnimationsPage() {
  return <PortfolioLab />;
}
