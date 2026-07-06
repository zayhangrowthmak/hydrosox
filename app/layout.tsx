import type { Metadata } from "next";
import { Bricolage_Grotesque, Hanken_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./components/SmoothScroll";
import AnnouncementBar from "./sections/AnnouncementBar";
import Header from "./sections/Header";
import Footer from "./sections/Footer";

// Display: Bricolage Grotesque — modern, engineered character, not an AI-default.
// Body/UI: Hanken Grotesk — highly legible, warm grotesque tuned for conversion copy.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});
const body = Hanken_Grotesk({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "HydroSox — Dry feet. Anywhere.",
  description:
    "Genuinely waterproof, breathable socks built on the Porelle® membrane and a 3-layer construction. Engineered for the outdoors and for wudu.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="bg-paper font-body text-graphite antialiased">
        <SmoothScroll />
        <AnnouncementBar />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
