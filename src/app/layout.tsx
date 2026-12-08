import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import "./globals.css";

const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
});
const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Muhamad Rojaka – Portofolio",
  description:
    "Portofolio Muhamad Rojaka, Junior Front End Developer dan mahasiswa Teknik Informatika Institut Teknologi Garut.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`dark ${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
