import type { Metadata } from "next";
import { Fraunces, IBM_Plex_Sans } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

const basePath = process.env.GITHUB_PAGES === "true" ? "/portfolio" : "";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const plex = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
  variable: "--font-plex",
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
    <html lang="en" className={`${fraunces.variable} ${plex.variable}`}>
      <body className="bg-bg font-editorial text-ink antialiased">{children}</body>
    </html>
  );
}
