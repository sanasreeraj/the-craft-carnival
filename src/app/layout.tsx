import type { Metadata } from "next";
import { Rye, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CarnivalHeader } from "@/components/CarnivalHeader";
import { CarnivalFooter } from "@/components/CarnivalFooter";

const rye = Rye({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  weight: ["600", "700", "800"],
  variable: "--font-serif",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Craft Carnival | Vintage Fairground Craft Workshop — Jeypore",
  description:
    "Join Potnuru Krutika & Tangudu Tanisha from 25 Dec – 31 Dec (3–6 PM) at Maharani Peta, Jeypore for Old English Calligraphy, Metal Embossing, Gouache Art & Paper-Cut Illustrations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${rye.variable} ${playfair.variable} ${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FFF8E7] text-[#231815] selection:bg-[#E6A817] selection:text-[#231815]">
        <CarnivalHeader />
        <main className="flex-1">{children}</main>
        <CarnivalFooter />
      </body>
    </html>
  );
}
