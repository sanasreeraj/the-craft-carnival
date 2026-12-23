import type { Metadata } from "next";
import { Rye, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { CarnivalHeader } from "@/components/CarnivalHeader";
import { CarnivalFooter } from "@/components/CarnivalFooter";

const rye = Rye({
  weight: "400",
  variable: "--font-display",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  weight: ["600", "700", "800"],
  variable: "--font-serif",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "The Craft Carnival | Vintage Fairground Craft Workshop — Jeypore",
  description:
    "Join Potnuru Krutika & Tangudu Tanisha from 25 Dec – 31 Dec (3–6 PM) at Maharani Peta, Jeypore for Old English Calligraphy, Metal Embossing & Paper-Cut Illustrations.",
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
      className={`${rye.variable} ${fraunces.variable} ${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-[#FDF6E7] text-[#1A2238] selection:bg-[#E8A838] selection:text-[#1A2238] paper-grain"
      >
        <CarnivalHeader />
        <main className="flex-1 relative overflow-x-clip">{children}</main>
        <CarnivalFooter />
      </body>
    </html>
  );
}
