
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TTOM Innsbruck Case Study | Website Design & Development",
  description:
    "Discover how MONARCH DIGITAL designed and developed the bilingual TTOM Innsbruck website, with responsive design, contact features, service presentation and online visibility.",
  alternates: {
    canonical: "/portfolio/ttom-innsbruck",
  },
  openGraph: {
    title: "TTOM Innsbruck | MONARCH DIGITAL Case Study",
    description:
      "A real website project by MONARCH DIGITAL: bilingual web design and digital solutions for a transport and moving business in Austria.",
    url: "https://monarch-digital.online/portfolio/ttom-innsbruck",
    siteName: "MONARCH DIGITAL",
    type: "article",
    images: [
      {
        url: "/images/ttom-mobile-portfolio.png",
        width: 1200,
        height: 630,
        alt: "TTOM Innsbruck website project by MONARCH DIGITAL",
      },
    ],
  },
};

export default function TTOMCaseStudyLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
