import type { Metadata } from "next";
import { ServicesContent } from "./ServicesContent";

export const metadata: Metadata = {
  title: "Web Design, SEO & Digital Services",
  description:
    "Explore MONARCH DIGITAL services: professional website design and development, SEO, branding and digital solutions for businesses.",
  alternates: {
    canonical: "/services",
    languages: {
      en: "/services",
      de: "/de/services",
      ro: "/ro/services",
      fr: "/fr/services",
      "x-default": "/services",
    },
  },
};

export default function ServicesPage() {
  return <ServicesContent initialLanguage="EN" />;
}