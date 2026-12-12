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
    default: "MONARCH DIGITAL | Premium Web Design & Digital Solutions",
    template: "%s | MONARCH DIGITAL",
  },
  description:
    "MONARCH DIGITAL creates premium websites, digital experiences, SEO solutions and branding for businesses looking to grow online.",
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
      "Premium website development, SEO, branding and digital solutions for modern businesses.",
    siteName: "MONARCH DIGITAL",
    type: "website",
    locale: "en_US",
  },
  robots: {
    index: true,
    follow: true,
  },
  verification: {
  google: "8ySErRAw_YJD0vGiYB_DE4lO8IC8DUHNh3ETIppbSbA",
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
