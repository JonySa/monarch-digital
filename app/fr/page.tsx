import type { Metadata } from "next";
import { HomePage } from "../HomePage";

export const metadata: Metadata = {
  title: "Création de Sites Web & SEO pour Entreprises",
description:
  "MONARCH DIGITAL conçoit des sites web professionnels et propose des services de web design, référencement naturel (SEO) et branding pour les entreprises francophones et internationales.",
  alternates: {
    canonical: "https://monarch-digital.online/fr",
    languages: {
      en: "https://monarch-digital.online/",
      de: "https://monarch-digital.online/de",
      ro: "https://monarch-digital.online/ro",
      fr: "https://monarch-digital.online/fr",
      "x-default": "https://monarch-digital.online/",
    },
  },
};

export default function FrenchHomePage() {
  return <HomePage initialLanguage="FR" />;
}