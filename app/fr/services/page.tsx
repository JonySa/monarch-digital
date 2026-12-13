import type { Metadata } from "next";
import { ServicesContent } from "../../services/ServicesContent";

export const metadata: Metadata = {
  title: "Conception Web, SEO & Services Digitaux",
  description:
    "Découvrez les services de MONARCH DIGITAL : développement web, SEO, Google Business, branding et solutions digitales personnalisées.",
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