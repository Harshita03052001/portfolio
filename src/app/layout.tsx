import type { Metadata } from "next";
import { Newsreader } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

const basePath = process.env.GITHUB_PAGES === "true" ? "/portfolio" : "";

const newsreader = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-newsreader",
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
    <html lang="en" className={newsreader.variable}>
      <body className="bg-bg font-editorial antialiased">{children}</body>
    </html>
  );
}
