import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";
import "modern-normalize/modern-normalize.css";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

const geistManrope = Manrope({
  variable: "--manrope-font-family",
  subsets: ["latin"],
});

const geistInter = Inter({
  variable: "--inter-font-second-family",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Rental Car",
    template: "%s | Rental Car",
  },
  description: "Browse rental cars and book a car online.",
  icons: {
    icon: "/favicon.svg",
  },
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
        <Footer />
      </body>
    </html>
  );
}
