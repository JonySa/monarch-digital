import type { Metadata } from "next";
import { ServicesContent } from "../../services/ServicesContent";

export const metadata: Metadata = {
  title: "Création de Sites Internet, Agence Web & SEO",
description:
  "MONARCH DIGITAL accompagne les entreprises avec la création de sites internet professionnels, le web design, le référencement SEO, le branding et des solutions digitales sur mesure.",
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