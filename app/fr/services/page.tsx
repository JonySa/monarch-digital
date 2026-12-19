
import type { Metadata } from "next";
import { ServicesContent } from "../../services/ServicesContent";

export const metadata: Metadata = {
  title: "Création de Sites Web, Développement Web & SEO",
  description:
    "MONARCH DIGITAL crée des sites web professionnels et sur mesure pour les entreprises. Découvrez nos services de web design, développement web, référencement naturel SEO et solutions digitales.",
  alternates: {
    canonical: "https://monarch-digital.online/fr/services",
    languages: {
      en: "https://monarch-digital.online/services",
      de: "https://monarch-digital.online/de/services",
      ro: "https://monarch-digital.online/ro/services",
      fr: "https://monarch-digital.online/fr/services",
      "x-default": "https://monarch-digital.online/services",
    },
  },
};

export default function FrenchServicesPage() {
  return <ServicesContent initialLanguage="FR" />;
}
