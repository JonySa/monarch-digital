import type { Metadata } from "next";
import { HomePage } from "../HomePage";

export const metadata: Metadata = {
  title: "Conception Web & Solutions Digitales pour Entreprises",
  description:
    "MONARCH DIGITAL crée des sites web premium, des stratégies SEO, du branding et des solutions digitales pour les entreprises en Europe et à l’international.",
  alternates: {
    canonical: "https://monarch-digital.online/fr",
    languages: {
      en: "https://monarch-digital.online/",
      de: "https://monarch-digital.online/de",
      ro: "https://monarch-digital.online/ro",
      fr: "https://monarch-digital.online/fr",
      "x-default": "https://monarch-digital.online/",
    },
  },
};

export default function FrenchHomePage() {
  return <HomePage initialLanguage="FR" />;
}