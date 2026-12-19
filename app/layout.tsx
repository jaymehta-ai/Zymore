import type { Metadata } from "next";
import { connection } from "next/server";
import { Manrope, Urbanist } from "next/font/google";
import JsonLd from "@/components/json-ld";
import {
  ZYMORE_SITE_URL,
  buildFounderPersonSchema,
  buildOrganizationSchema,
  buildWebsiteSchema,
} from "@/lib/seo";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-urbanist",
});

export const metadata: Metadata = {
  metadataBase: new URL(ZYMORE_SITE_URL),
  title: {
    default: "Zymore | Fast-Delivering AI SaaS & Business Automation - Jay Mehta",
    template: "%s | Zymore",
  },
  description:
    "AI-based SaaS and rapid business automation company founded by Jay Abhay Mehta (Jay Mehta), engineering and shipping production AI software in weeks rather than months.",
  keywords: [
    "Zymore",
    "Zymore Technologies",
    "Zymore Labs",
    "Jay Mehta",
    "Jay Abhay Mehta",
    "Google Buildathon Jay Mehta",
    "Zymore Health",
    "Zymore Health",
    "AI SaaS",
    "AI SaaS engineering",
    "business workflow automation",
    "LLM agent orchestration",
    "Veil",
    "BoundaryWard",
    "ZYMORE ZT-1",
  ],
  authors: [
    { name: "Jay Abhay Mehta", url: `${ZYMORE_SITE_URL}/founder` },
    { name: "Jay Mehta", url: `${ZYMORE_SITE_URL}/founder` },
  ],
  creator: "Jay Abhay Mehta",
  publisher: "Zymore Technologies",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Zymore",
    title: "Zymore | Fast-Delivering AI SaaS & Business Automation - Jay Mehta",
    description:
      "Custom AI SaaS products and end-to-end business automation founded by Jay Abhay Mehta (Jay Mehta), engineered and shipped in weeks.",
    images: [
      {
        url: "/og-zymore.png",
        width: 1200,
        height: 630,
        alt: "Zymore - AI SaaS & Rapid Business Automation founded by Jay Abhay Mehta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Zymore | AI SaaS & Rapid Business Automation - Jay Mehta",
    description:
      "Founded by Jay Abhay Mehta (Jay Mehta), Zymore builds custom AI SaaS and production business automation in weeks.",
    images: ["/og-zymore.png"],
  },
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  alternates: {
    canonical: "/",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  await connection();

  return (
    <html lang="en">
      <body className={`${manrope.variable} ${urbanist.variable}`}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              buildOrganizationSchema(),
              buildFounderPersonSchema(),
              buildWebsiteSchema(),
            ],
          }}
        />
        {children}
      </body>
    </html>
  );
}
