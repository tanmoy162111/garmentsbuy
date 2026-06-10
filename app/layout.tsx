import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const body = Inter({ subsets: ["latin"], variable: "--font-body" });
const display = Inter_Tight({ subsets: ["latin"], weight: ["600","700","800"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Meridian Sourcing — Sourcing the world's wardrobe from Bangladesh",
  description: "A leading Bangladesh apparel buying house: full-service sourcing, merchandising, quality assurance and compliance — sketch to shipment.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body className="min-h-screen antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
