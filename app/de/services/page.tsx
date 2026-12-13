import type { Metadata } from "next";
import { ServicesContent } from "../../services/ServicesContent";

export const metadata: Metadata = {
  title: "Webdesign, SEO & Digitale Dienstleistungen",
  description:
    "Entdecken Sie die digitalen Dienstleistungen von MONARCH DIGITAL: Webentwicklung, SEO, Google Business, Branding und individuelle digitale Lösungen.",
  alternates: {
    canonical: "https://monarch-digital.online/de/services",
    languages: {
      en: "https://monarch-digital.online/services",
      de: "https://monarch-digital.online/de/services",
      ro: "https://monarch-digital.online/ro/services",
      fr: "https://monarch-digital.online/fr/services",
      "x-default": "https://monarch-digital.online/services",
    },
  },
};

export default function GermanServicesPage() {
  return <ServicesContent initialLanguage="DE" />;
}