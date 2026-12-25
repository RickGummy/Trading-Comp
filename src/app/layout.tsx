import type { Metadata } from "next";
import { Inter_Tight, Protest_Revolution, VT323, Yeseva_One } from "next/font/google";
import { FallingNumbers } from "@/components/backdrop/FallingNumbers";
import { Landscape } from "@/components/backdrop/Landscape";
import { site } from "@/content/site";
import "./globals.css";

const yeseva = Yeseva_One({
  variable: "--font-yeseva",
  subsets: ["latin"],
  weight: "400",
});

// Homepage title only.
const protest = Protest_Revolution({
  variable: "--font-protest",
  subsets: ["latin"],
  weight: "400",
});

// LED ticker beside the logo.
const vt323 = VT323({
  variable: "--font-vt323",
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

// Runs before the first paint so the finished page never flashes. Plays once per
// browser session, on the homepage only. Add ?intro to the URL to replay it.
const introScript = `try {
  if (
    location.pathname === "/" && !location.hash &&
    !matchMedia("(prefers-reduced-motion: reduce)").matches &&
    (new URLSearchParams(location.search).has("intro") || !sessionStorage.getItem("tam-intro"))
  ) {
    document.documentElement.dataset.intro = "play";
    sessionStorage.setItem("tam-intro", "1");
  }
} catch {}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${yeseva.variable} ${protest.variable} ${vt323.variable} ${interTight.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <Landscape />
        <FallingNumbers />
        {children}
      </body>
    </html>
  );
}
