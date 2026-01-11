import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ContactPopup from "@/components/ContactPopup";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "T-Shirt Store",
  description: "Premium quality t-shirts",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <ContactPopup />
        <Toaster position="bottom-right" />
      </body>
    </html>
  );
}
