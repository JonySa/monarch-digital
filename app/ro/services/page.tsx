import type { Metadata } from "next";
import { ServicesContent } from "../../services/ServicesContent";

export const metadata: Metadata = {
  title: "Web Design, SEO și Servicii Digitale",
  description:
    "Descoperă serviciile MONARCH DIGITAL: dezvoltare website-uri, SEO, Google Business, branding și soluții digitale personalizate.",
  alternates: {
    canonical: "https://monarch-digital.online/ro/services",
    languages: {
      en: "https://monarch-digital.online/services",
      de: "https://monarch-digital.online/de/services",
      ro: "https://monarch-digital.online/ro/services",
      fr: "https://monarch-digital.online/fr/services",
"x-default": "https://monarch-digital.online/services",
    },
  },
};

export default function RomanianServicesPage() {
  return <ServicesContent initialLanguage="RO" />;
}