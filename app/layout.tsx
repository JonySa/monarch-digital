import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export const metadata: Metadata = {
  metadataBase: new URL("https://monarch-digital.online"),

  title: {
    default: "Web Design & Website Development for Businesses | MONARCH DIGITAL",
    template: "%s | MONARCH DIGITAL",
  },

  description:
    "MONARCH DIGITAL creates responsive websites for businesses worldwide, combining custom web design, website development, SEO optimization and branding.",

  applicationName: "MONARCH DIGITAL",

  openGraph: {
    title: "Web Design & Website Development | MONARCH DIGITAL",
    description:
      "Custom business websites, responsive web design, SEO optimization and branding for businesses worldwide.",
    siteName: "MONARCH DIGITAL",
    type: "website",
    locale: "en_US",
    url: "https://monarch-digital.online",
    images: [
      {
        url: "/images/og-monarch.png",
        width: 1648,
        height: 928,
        alt: "MONARCH DIGITAL - Web Design and Website Development",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Web Design & Website Development | MONARCH DIGITAL",
    description:
      "Custom websites, web design, SEO and branding for modern businesses.",
    images: ["/images/og-monarch.png"],
  },

  robots: {
    index: true,
    follow: true,
  },

  verification: {
    google: "8ySErRAw_YJD0vGiYB_DE4lO8IC8DUHNh3ETIppbSbA",
    other: {
      "websitelaunches-verification": "cb176640b22214749b25c5473f38618e",
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
