// app/layout.tsx (or wherever this file lives)
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import dynamic from "next/dynamic";
import ImageSlider from "@/components/ImageSlider";

// 🚀 Lazy-load Footer on the client only
const Footer = dynamic(() => import("@/components/Footer"), {
  loading: () => <div className="h-40" /> // lightweight placeholder
});

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Thundermac",
  description: "One-Stop Destination for Premium Apple Products",
};
const images = [
  { src: '/Customers/1.webp', alt: 'Image 1', width: 300, height: 200 },
  { src: '/Customers/2.webp', alt: 'Image 2', width: 300, height: 200 },
  { src: '/Customers/3.webp', alt: 'Image 3', width: 300, height: 200 },
  { src: '/Customers/4.webp', alt: 'Image 4', width: 300, height: 200 },
  { src: '/Customers/5.webp', alt: 'Image 5', width: 300, height: 200 },
  { src: '/Customers/6.webp', alt: 'Image 6', width: 300, height: 200 },
  { src: '/Customers/7.webp', alt: 'Image 7', width: 300, height: 200 },
  { src: '/Customers/8.webp', alt: 'Image 8', width: 300, height: 200 },
  { src: '/Customers/9.webp', alt: 'Image 9', width: 300, height: 200 },

];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Navbar />
        <main>{children}</main>
        <ImageSlider images={images} />
        <div className="mt-10">
          <Footer />
        </div>
      </body>
    </html>
  );
}
