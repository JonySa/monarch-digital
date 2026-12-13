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
  alternates: {
  canonical: "/",
  languages: {
    "en": "/",
    "de": "/de",
    "ro": "/ro",
    "fr": "/fr",
    "x-default": "/",
  },
},
  
  title: {
    default: "MONARCH DIGITAL | Premium Web Design & Digital Solutions",
    template: "%s | MONARCH DIGITAL",
  },
  description:
    
  "MONARCH DIGITAL is an independent digital studio creating premium websites, SEO strategies, branding, logo design and digital solutions that help businesses build a stronger online presence.",
  applicationName: "MONARCH DIGITAL",
  keywords: [
    "MONARCH DIGITAL",
    "web design",
    "website development",
    "SEO services",
    "digital solutions",
    "logo design",
    "branding",
    "business websites",
  ],
  
openGraph: {
  title: "MONARCH DIGITAL | Premium Web Design & Digital Solutions",
  description:
    "MONARCH DIGITAL is an independent digital studio creating premium websites, SEO strategies, branding, logo design and digital solutions that help businesses build a stronger online presence.",
  siteName: "MONARCH DIGITAL",
  type: "website",
  locale: "en_US",
  url: "https://monarch-digital.online",
  images: [
    {
      url: "/images/og-monarch.png",
      width: 1648,
      height: 928,
      alt: "MONARCH DIGITAL - Premium Digital Solutions",
    },
  ],
},
twitter: {
  card: "summary_large_image",
  title: "MONARCH DIGITAL | Premium Web Design & Digital Solutions",
  description:
    "Premium websites, SEO, branding and digital solutions for modern businesses.",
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
