import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StatsBar from "@/components/StatsBar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "İkonik - Tahmin Piyasası",
  description:
    "Türkiye'nin lider tahmin piyasası platformu. Geleceği tahmin et, pozisyon al ve kazan.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" className={`${inter.variable} h-full`}>
      <body className="flex min-h-full flex-col font-[var(--font-inter)]">
        <Header />
        <StatsBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
