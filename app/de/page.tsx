import type { Metadata } from "next";
import { HomePage } from "../HomePage";


export const metadata: Metadata = {
  title: "Webdesign & Webentwicklung für Unternehmen",
  description:
    "MONARCH DIGITAL erstellt professionelle, responsive Websites und bietet individuelle Webentwicklung sowie SEO-Optimierung für Unternehmen in Österreich, Deutschland und Europa.",
  alternates: {
    canonical: "https://monarch-digital.online/de",
    languages: {
      en: "https://monarch-digital.online/",
      de: "https://monarch-digital.online/de",
      ro: "https://monarch-digital.online/ro",
      fr: "https://monarch-digital.online/fr",
      "x-default": "https://monarch-digital.online/",
    },
  },
};


export default function GermanHomePage() {
  return <HomePage initialLanguage="DE" />;
}