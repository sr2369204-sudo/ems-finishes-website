import type { Metadata } from "next";
import { Cairo, Raleway } from "next/font/google";
import "./globals.css";
import { company } from "@/data/site";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import Cursor from "@/components/Cursor";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "600", "700", "800"],
  variable: "--font-cairo",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "500", "700", "800"],
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: `${company.fullNameAr} | ${company.slogan}`,
  description: company.description,
  icons: { icon: "/brand/logo.jpg" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${raleway.variable} h-full antialiased`}>
      <body className="min-h-full bg-cream text-charcoal">
        <SmoothScroll />
        <Preloader />
        <Cursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
