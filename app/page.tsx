import type { Metadata } from "next";
import { HomePage } from "./HomePage";

export const metadata: Metadata = {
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