import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import "modern-normalize/modern-normalize.css";
import Header from "@/components/Header/Header";

const geistManrope = Manrope({
  variable: "--manrope-font-family",
  subsets: ["latin"],
});

const geistInter = Inter({
  variable: "--inter-font-second-family",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rental Car",
  description: "Car rental catalog. Browse available cars and book online.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistManrope.variable} ${geistInter.variable}`}
    >
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
