
import type { Metadata } from "next";
import { ServicesContent } from "../../services/ServicesContent";

export const metadata: Metadata = {
  title: "Creare Site Web și Web Design Profesional | MONARCH DIGITAL",
  description:
    "MONARCH DIGITAL oferă servicii de creare site-uri web pentru firme, web design modern, dezvoltare website-uri personalizate și optimizare SEO pentru afaceri din România și internațional.",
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
