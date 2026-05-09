import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Azure Haven Resort | Luxury Tropical Resort in the Maldives",
  description:
    "Experience unparalleled luxury at Azure Haven Resort. Overwater villas, world-class dining, award-winning spa, and pristine white sand beaches in the Maldives. Book your dream escape today.",
  keywords: [
    "luxury resort",
    "Maldives",
    "overwater villa",
    "tropical resort",
    "beach resort",
    "spa resort",
    "Azure Haven",
  ],
  openGraph: {
    title: "Azure Haven Resort | Where Paradise Meets Luxury",
    description:
      "Overwater villas, world-class dining, award-winning spa, and pristine beaches.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
