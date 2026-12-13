import type { Metadata } from "next";
import { HomePage } from "../HomePage";

export const metadata: Metadata = {
  title: "Web Design și Soluții Digitale pentru Afaceri",
  
description:
  "MONARCH DIGITAL oferă servicii de web design, creare website-uri profesionale, SEO și branding pentru afaceri din România și internațional.",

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