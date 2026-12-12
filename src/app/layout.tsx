import type { Metadata, Viewport } from "next";
import {
  Alex_Brush,
  Cormorant_Garamond,
  Great_Vibes,
  Pinyon_Script,
  Tiro_Devanagari_Marathi,
} from "next/font/google";
import { WEDDING } from "@/data/wedding";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const pinyon = Pinyon_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pinyon",
  display: "swap",
});

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-great-vibes",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-alex-brush",
  display: "swap",
});

const tiroMarathi = Tiro_Devanagari_Marathi({
  subsets: ["devanagari", "latin"],
  weight: "400",
  variable: "--font-marathi",
  display: "swap",
});

function getMetadataBase(): URL {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : undefined) ||
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined) ||
    "http://localhost:3000";
  return new URL(raw);
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: WEDDING.meta.title,
  description: WEDDING.meta.description,
  openGraph: {
    title: WEDDING.meta.title,
    description: WEDDING.meta.description,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: WEDDING.meta.title,
    description: WEDDING.meta.description,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#5c1a33",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-couple-font={WEDDING.fonts.coupleNames}
      data-heading-font={WEDDING.fonts.sectionHeadings}
      className={`${cormorant.variable} ${pinyon.variable} ${greatVibes.variable} ${alexBrush.variable} ${tiroMarathi.variable} h-full`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
