import type { Viewport } from "next";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Analytics from "@/components/Analytics";
import { malamFonts } from "@/lib/fonts";
import { rootMetadata } from "@/lib/seo";

export const metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#0b1729",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className={`${malamFonts} font-sans`}>
        <MotionProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#8f5239] focus:px-4 focus:py-2 focus:text-white"
          >
            Lewati ke konten
          </a>
          <Header />
          {children}
          <Footer />
          <Analytics />
        </MotionProvider>
      </body>
    </html>
  );
}
