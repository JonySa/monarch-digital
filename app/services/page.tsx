
import type { Metadata } from "next";
import { ServicesContent } from "./ServicesContent";

export const metadata: Metadata = {
  title: "Web Design, Website Development & SEO Services",
  description:
    "MONARCH DIGITAL provides professional web design, custom website development, SEO optimization and digital solutions for businesses worldwide.",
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
