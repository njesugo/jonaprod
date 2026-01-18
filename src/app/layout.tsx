import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { CalendarProvider } from "@/lib/CalendarContext";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Jona | Production Vidéo Stratégique pour Startups B2B",
  description: "Transformez votre pitch en machine à leads. 3 vidéos stratégiques pour startups B2B qui veulent lever ou scaler. Garantie ROI ou remboursé. Livré en 3 semaines.",
  keywords: ["vidéo startup", "pitch investisseurs", "production vidéo B2B", "levée de fonds", "vidéo marketing"],
  authors: [{ name: "Jona" }],
  openGraph: {
    title: "Jona | Production Vidéo Stratégique pour Startups B2B",
    description: "Transformez votre pitch en machine à leads. 3 vidéos stratégiques pour startups B2B.",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${inter.className} antialiased`}
      >
        <CalendarProvider calLink="jonaprod">
          {children}
        </CalendarProvider>
      </body>
    </html>
  );
}
