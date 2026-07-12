import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Shippori_Mincho } from "next/font/google";
import { OrganizationStructuredData } from "@/components/StructuredData";
import BackToTop from "@/components/BackToTop";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const shippori = Shippori_Mincho({
  variable: "--font-shippori",
  weight: ["500"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  title: {
    default: "Tomo Sushi - Japanese Restaurant",
    template: "%s | Tomo Sushi",
  },
  description:
    "Tomo Sushi offers authentic Japanese cuisine with fresh sushi, sashimi, and traditional dishes. Locations in Richmond Hill and Mississauga.",
  keywords: [
    "sushi",
    "Japanese restaurant",
    "sashimi",
    "Richmond Hill",
    "Mississauga",
    "Japanese food",
    "Tomo Sushi",
  ],
  metadataBase: new URL("https://www.tomosushi.ca"),
  alternates: {
    canonical: "/",
    languages: {
      "en-CA": "/",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "Tomo Sushi",
    title: "Tomo Sushi - Japanese Restaurant",
    description:
      "Authentic Japanese cuisine with fresh sushi, sashimi, and traditional dishes. Locations in Richmond Hill and Mississauga.",
    images: [
      {
        url: "/images/video-1-poster.jpg",
        width: 1200,
        height: 630,
        alt: "Tomo Sushi - Japanese Restaurant",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tomo Sushi - Japanese Restaurant",
    description:
      "Authentic Japanese cuisine with fresh sushi, sashimi, and traditional dishes.",
    images: ["/images/video-1-poster.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable} ${shippori.variable}`}>
      <body>
        <OrganizationStructuredData />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        {children}
        <BackToTop />
      </body>
    </html>
  );
}
