import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "N Gandhi Advance Material Technology Pvt. Ltd.",
  description: "Advanced Technical Ceramics for High-Performance Industries.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.jpg" type="image/jpeg" />
      </head>
      <body suppressHydrationWarning>
        <Navbar />
        <main className="pt-[52px]">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}