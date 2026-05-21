import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import CursorTrail from "@/components/CursorTrail";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400"],
  style: ["italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ashwina Jayakrishnan | Built Different",
  description: "Builder of chaotic, useful things. Full-stack developer from Coimbatore.",
  openGraph: {
    title: "Ashwina Jayakrishnan | Built Different",
    description: "Builder of chaotic, useful things. Full-stack developer from Coimbatore.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${cormorant.variable} scroll-smooth`}
    >
      <body className="grain min-h-screen antialiased">
        <CursorTrail />
        {children}
      </body>
    </html>
  );
}
