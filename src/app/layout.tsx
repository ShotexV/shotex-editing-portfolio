import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Anthony — Monteur Vidéo Freelance",
  description:
    "Monteur vidéo freelance spécialisé dans la création de contenus percutants pour marques, créateurs et entreprises.",
  openGraph: {
    title: "Anthony — Monteur Vidéo Freelance",
    description: "Du brief à la livraison, je transforme vos rushs en histoires visuelles mémorables.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${GeistMono.variable}`}>
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
