import type { Metadata } from "next";
import { Outfit, Geist_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Evan Austin | Elite Athletic & Fitness Coaching",
  description: "Personalized coaching, competition hypertrophy splits, and discipline-driven training systems by Coach Evan Austin.",
  icons: {
    icon: [
      { url: "/images/evan-logo.svg", type: "image/svg+xml" },
    ],
    shortcut: "/images/evan-logo.svg",
    apple: "/images/evan-logo.svg",
  },
};

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${geistMono.variable} h-full antialiased bg-black text-white`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-grow">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
