import type { Metadata } from "next";
import { DM_Sans, Fraunces } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

const basePath = process.env.GITHUB_PAGES === "true" ? "/portfolio" : "";

const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-fraunces",
});

const dm = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-dm",
});

export const metadata: Metadata = {
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  alternates: { canonical: site.url },
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    url: site.url,
    locale: "en_CA",
  },
  icons: { icon: `${basePath}/favicon.svg` },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${dm.variable}`}>
      <body className="bg-bg font-technical text-ink antialiased">{children}</body>
    </html>
  );
}
