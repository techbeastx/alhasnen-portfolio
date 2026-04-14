import type { Metadata } from "next";
import { Inter, Permanent_Marker, Orbitron, Playfair_Display, Teko, Syncopate } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import MusicPlayer from "@/components/ui/MusicPlayer";
import Preloader from "@/components/ui/Preloader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const permanentMarker = Permanent_Marker({
  variable: "--font-marker",
  weight: "400",
  subsets: ["latin"],
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const teko = Teko({
  variable: "--font-teko",
  weight: ["400", "700"],
  subsets: ["latin"],
});

const syncopate = Syncopate({
  variable: "--font-syncopate",
  weight: ["400", "700"],
  subsets: ["latin"],
});


export const metadata: Metadata = {
  title: "Al Hasnen | Freelance Web Developer & UI/UX Designer",
  description: "High-converting, Apple-inspired portfolio for Al Hasnen. Elevate your brand with premium digital experiences. Hire me on Fiverr.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${permanentMarker.variable} ${orbitron.variable} ${playfair.variable} ${teko.variable} ${syncopate.variable} scroll-smooth`}>
      <body className="min-h-screen bg-background text-foreground selection:bg-black/10 dark:selection:bg-white/10">
        <SmoothScrollProvider>
          <Preloader />
          {children}
          <MusicPlayer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

