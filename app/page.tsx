
import type { Metadata } from "next";
import { HomePage } from "./HomePage";

export const metadata: Metadata = {
  title: "Web Design & Website Development for Businesses",
  description:
    "MONARCH DIGITAL creates professional, responsive websites for businesses worldwide, with custom web design, development and SEO optimization.",

  alternates: {
    canonical: "/",
    languages: {
      en: "/",
      de: "/de",
      ro: "/ro",
      fr: "/fr",
      "x-default": "/",
    },
  },
};

export default function Home() {
  return <HomePage initialLanguage="EN" />;
}
