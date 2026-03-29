import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: "Fashion Viet - Thời trang hiện đại",
  description: "Nền tảng thương mại điện tử thời trang phong cách Việt.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi" className={`${geist.variable} h-full`}>
      <body className="min-h-full bg-white font-sans text-zinc-900 antialiased">
        <Navbar />
        <main className="mx-auto w-full max-w-7xl px-4 py-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
