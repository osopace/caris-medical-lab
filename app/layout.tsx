import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Caris Medical Lab | Accurate Diagnostics. Trusted Care.",
  description:
    "Professional medical laboratory in Lagos, Nigeria. Fast, reliable diagnostic testing including blood tests, infection screening, hormonal tests, fertility tests, and corporate screening.",
  keywords:
    "medical lab Lagos, blood test, infection screening, hormonal test, fertility test, diagnostic lab Nigeria",
  icons: {
    icon: "/caris-logo-real.png",
    apple: "/caris-logo-real.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col antialiased bg-white text-[#1E293B]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
