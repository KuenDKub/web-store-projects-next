import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";
import type { Metadata } from "next";
import { Athiti } from "next/font/google";
import React from "react";
import "./globals.css";
import { Providers } from "../components/providers/providers";

const athiti = Athiti({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700"],
  variable: "--font-athiti",
});

export const metadata: Metadata = {
  title: "WebStore - โปรเจกต์เว็บไซต์สำเร็จรูป",
  description: "ร้านขายโปรเจกต์เว็บไซต์สำเร็จรูปคุณภาพสูง พร้อมให้บริการและสนับสนุนหลังการขาย",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="th" className={athiti.variable}>
      <body className={`${athiti.className} font-sans`}>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
