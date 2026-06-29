import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const sans = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

const display = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

const SITE_URL = "https://lumen.studio";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lumen — Independent Design & Engineering Studio",
    template: "%s · Lumen",
  },
  description:
    "Lumen is an independent studio crafting premium brand identities, products and digital experiences for ambitious companies. Strategy, design and engineering under one roof.",
  keywords: [
    "design studio",
    "brand identity",
    "product design",
    "web development",
    "creative agency",
    "digital experience",
  ],
  authors: [{ name: "Lumen Studio" }],
  creator: "Lumen Studio",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "Lumen Studio",
    title: "Lumen — Independent Design & Engineering Studio",
    description:
      "Premium brand identities, products and digital experiences for ambitious companies.",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "Lumen Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lumen — Independent Design & Engineering Studio",
    description:
      "Premium brand identities, products and digital experiences for ambitious companies.",
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#08090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Lumen Studio",
  url: SITE_URL,
  description:
    "Independent studio crafting premium brand identities, products and digital experiences.",
  sameAs: [
    "https://twitter.com/lumenstudio",
    "https://www.linkedin.com/company/lumenstudio",
    "https://www.instagram.com/lumenstudio",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {/* Dark, clear 3-color gradient that travels side to side */}
        <div className="bg-flow" aria-hidden="true" />
        {children}
        <div className="grain" aria-hidden="true" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
