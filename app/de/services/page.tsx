import type { Metadata } from "next";
import { ServicesContent } from "../../services/ServicesContent";

export const metadata: Metadata = {
 
title: "Webdesign Agentur, SEO & Website-Erstellung | MONARCH DIGITAL",
description:
  "Professionelle Websites erstellen lassen: MONARCH DIGITAL bietet modernes Webdesign, SEO, Branding und digitale Lösungen für Unternehmen in Österreich und Deutschland.",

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