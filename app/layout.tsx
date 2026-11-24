import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  metadataBase: new URL("https://limaz.in"),
  title: { default: "Limaz Enterprises – Makhana & Turmeric Manufacturer, Katihar, Bihar", template: "%s | Limaz Enterprises" },
  description: "Limaz Enterprises is a Makhana (fox nut) and Turmeric (Haldi) manufacturer and supplier from Katihar, Bihar. Loose Makhana, Phool Makhana, Raw Fox Nuts, Turmeric Powder and Kasturi Haldi.",
  icons: { icon: "/assets/img/favicon.png" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>
        <ScrollProgress />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
