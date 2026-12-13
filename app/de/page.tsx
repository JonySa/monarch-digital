import type { Metadata } from "next";
import { HomePage } from "../HomePage";

export const metadata: Metadata = {
  title: "Webdesign & Digitale Lösungen für Unternehmen",
  description:
    "MONARCH DIGITAL entwickelt hochwertige Websites, SEO-Strategien, Branding und digitale Lösungen für Unternehmen in Europa und international.",
  alternates: {
    canonical: "https://monarch-digital.online/de",
    languages: {
      "en": "https://monarch-digital.online/",
      "de": "https://monarch-digital.online/de",
      "ro": "https://monarch-digital.online/ro",
      "fr": "https://monarch-digital.online/fr",
      "x-default": "https://monarch-digital.online/",
    },
  },
};

export default function GermanHomePage() {
  return <HomePage initialLanguage="DE" />;
}