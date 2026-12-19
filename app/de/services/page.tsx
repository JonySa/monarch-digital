
import type { Metadata } from "next";
import { ServicesContent } from "../../services/ServicesContent";

export const metadata: Metadata = {
  title: "Webdesign, Website-Erstellung & SEO für Unternehmen",
  description:
    "MONARCH DIGITAL erstellt professionelle Websites für Unternehmen. Entdecken Sie individuelles Webdesign, moderne Website-Entwicklung, SEO-Optimierung und digitale Lösungen für Österreich, Deutschland und Europa.",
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
