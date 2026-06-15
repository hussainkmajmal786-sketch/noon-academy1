import type { Metadata } from "next";
import { Inter, Playfair_Display, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

// Body — clean, legible
const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

// Display — classic high-contrast serif for elegant headings
const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

// Accent — refined garamond for editorial subheads / quotes
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: "Noon — The Virtual Moral School",
  description:
    "Quality Islamic & moral education in innovative ways. Structured 3-level curriculum, live classes, habit tracking, and character building.",
  keywords: ["Islamic education", "moral school", "Quran", "online madrasa", "LMS"],
  icons: { icon: "/noon-logo.jpg", apple: "/noon-logo.jpg" },
  openGraph: {
    title: "Noon — The Virtual Moral School",
    description:
      "Quality Islamic & moral education in innovative ways.",
    images: ["/promo-banner.jpg"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} ${cormorant.variable} font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
