
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Design, SEO & Digital Services",
  description:
    "Discover MONARCH DIGITAL services: custom website development, SEO, Google Business, branding, logo design, business cards, QR codes and digital consulting.",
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
  openGraph: {
    title: "Digital Services | MONARCH DIGITAL",
    description:
      "Explore professional website development, SEO, branding and digital solutions for modern businesses.",
    url: "https://monarch-digital.online/services",
    siteName: "MONARCH DIGITAL",
    type: "website",
    images: [
      {
        url: "/images/og-monarch.png",
        width: 1648,
        height: 928,
        alt: "MONARCH DIGITAL - Digital Services",
      },
    ],
  },
};

export default function ServicesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
