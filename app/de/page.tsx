import type { Metadata } from "next";
import { HomePage } from "../HomePage";

export const metadata: Metadata = {
 
title: "Webdesign & SEO für Unternehmen | MONARCH DIGITAL",
description:
  "Professionelles Webdesign, moderne Websites und SEO für Unternehmen in Österreich und Deutschland. MONARCH DIGITAL entwickelt digitale Lösungen für Ihren Online-Erfolg.",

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