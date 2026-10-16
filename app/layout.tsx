import type { Metadata } from "next";
import { Amatic_SC, Dosis } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ConnectSection from "@/components/ConnectSection";
import { SITE } from "@/lib/site";
import { MotionProvider, ScrollProgress } from "@/components/motion";
import "./globals.css";

const amatic = Amatic_SC({ variable: "--font-amatic", weight: ["400", "700"], subsets: ["latin"], display: "swap" });
const dosis = Dosis({ variable: "--font-dosis", weight: ["300", "400", "500", "600", "700"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.name} - Retreat Venues`, template: `%s | ${SITE.name}` },
  description:
    "Host your wellness or yoga retreat in Bali. The largest online resource dedicated exclusively to retreat centers in Bali, with excursions and full on-ground support.",
  openGraph: { siteName: SITE.name, type: "website", images: ["/images/home/DSC_1663cropped-hero.jpg"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${amatic.variable} ${dosis.variable}`}>
      <body className="min-h-svh flex flex-col">
        <MotionProvider>
          <ScrollProgress />
          <Header />
          <main className="flex-1">{children}</main>
          <ConnectSection />
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
