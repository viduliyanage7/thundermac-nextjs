// app/layout.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import dynamic from "next/dynamic";
import ImageSlider from "@/components/ImageSlider";
import { siteOrigin } from "@/lib/seo";

const Footer = dynamic(() => import("@/components/Footer"), {
  loading: () => <div className="h-40" />,
});

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: "Thundermac",
  description: "One-Stop Destination for Premium Apple Products",
  // icons: {
  //   icon: "/logo.png",
  // },
};

type BunnyFile = {
  ObjectName: string;
  Path: string;
  IsDirectory: boolean;
};

async function getBunnyImages() {
  const accessKey = process.env.BUNNY_STORAGE_ACCESS_KEY;
  const cdnUrl = process.env.BUNNY_CDN_URL;
  if (!accessKey || !cdnUrl) return [];

  const res = await fetch(
    `https://storage.bunnycdn.com/thundermac-happy-customer/`,
    {
      headers: {
        AccessKey: accessKey,
      },
      // Revalidate every 1 hour
      next: { revalidate: 3600 },
    }
  );

  if (!res.ok) {
    console.error("Failed to fetch Bunny images:", await res.text());
    return [];
  }

  const files: BunnyFile[] = await res.json();

  return files
    .filter((file) => !file.IsDirectory)
    .filter((file) => /\.(jpg|jpeg|png|webp|gif|avif)$/i.test(file.ObjectName))
    .map((file, index) => ({
      src: `${cdnUrl}/${file.ObjectName}`,
      alt: `Customer Image ${index + 1}`,
      width: 300,
      height: 200,
    }));
}

async function CustomerGallery() {
  try {
    const images = await getBunnyImages();
    return images.length > 0 ? <ImageSlider images={images} /> : null;
  } catch (error) {
    console.error("Failed to load customer gallery:", error);
    return null;
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <Navbar />
        <main>{children}</main>

        <Suspense fallback={null}>
          <CustomerGallery />
        </Suspense>

        <div className="mt-10">
          <Footer />
        </div>
      </body>
    </html>
  );
}
