import type { Metadata } from "next";
import { Inter_Tight, Yeseva_One } from "next/font/google";
import { FallingNumbers } from "@/components/backdrop/FallingNumbers";
import { Landscape } from "@/components/backdrop/Landscape";
import { site } from "@/content/site";
import "./globals.css";

const yeseva = Yeseva_One({
  variable: "--font-yeseva",
  subsets: ["latin"],
  weight: "400",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${site.name} · ${site.season}`,
  description: site.tagline,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${yeseva.variable} ${interTight.variable}`}>
      <body>
        <Landscape />
        <FallingNumbers />
        {children}
      </body>
    </html>
  );
}
