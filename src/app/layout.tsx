import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/ui/navbar";
import { Footer } from "@/components/ui/footer";
import { LoadingScreen } from "@/components/ui/loading-screen";
import { EnquiryPopup } from "@/components/ui/enquiry-popup";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Q Constructions | Premium Civil Engineering & Turnkey Solutions",
  description: "Q Constructions offers expert project management, turnkey construction, and architectural design for residential and commercial projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <LoadingScreen />
        <Navbar />
        <main className="min-h-screen">
          {children}
        </main>
        <EnquiryPopup />
        <Footer />
      </body>
    </html>
  );
}
