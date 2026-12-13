import type { Metadata } from "next";
import { HomePage } from "../HomePage";

export const metadata: Metadata = {
  title: "Web Design și Soluții Digitale pentru Afaceri",
  description:
    "MONARCH DIGITAL creează website-uri premium, strategii SEO, branding și soluții digitale pentru afaceri din Europa și din întreaga lume.",
  alternates: {
    canonical: "https://monarch-digital.online/ro",
    languages: {
      en: "https://monarch-digital.online/",
      de: "https://monarch-digital.online/de",
      ro: "https://monarch-digital.online/ro",
      fr: "https://monarch-digital.online/fr",
      "x-default": "https://monarch-digital.online/",
    },
  },
};

export default function RomanianHomePage() {
  return <HomePage initialLanguage="RO" />;
}