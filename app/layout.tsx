import type { Metadata } from "next";
import { connection } from "next/server";
import { Manrope, Urbanist } from "next/font/google";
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
  metadataBase: new URL("https://zymore.tech"),
  title: {
    default: "Zymore | Fast-Delivering AI SaaS & Business Automation",
    template: "%s | Zymore",
  },
  description:
    "AI-based SaaS and business automation company founded by Jay Abhay Mehta, building and shipping production automation platforms in weeks rather than months.",
  openGraph: {
    type: "website",
    siteName: "Zymore",
    title: "Zymore | Fast-Delivering AI SaaS & Business Automation",
    description:
      "Custom AI SaaS products and end-to-end business automation engineered and shipped in weeks rather than months.",
  },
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
      <body className={`${manrope.variable} ${urbanist.variable}`}>{children}</body>
    </html>
  );
}
