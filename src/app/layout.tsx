import type { Metadata } from "next";
import { Rubik } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/header/Header";
import "./globals.css";
import Breadcrumbs from "@/components/Breadcrumbs";

const rubik = Rubik({
  variable: "--font-rubik",
  subsets: ["latin", "cyrillic"],
});



export const metadata: Metadata = {
  title: "Северяночка",
  description: "Доставка и покупка продуктов питания",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${rubik.variable} font-sans`}
    >
      <body className="min-h-full flex flex-col">
        <Header />
        <Breadcrumbs/>
        {children}
        <Footer />
      </body>
    </html>
  );
}
