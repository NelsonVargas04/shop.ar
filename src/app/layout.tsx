import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shop.ar | Online Store - Electronics, Fashion & More",
  description: "Shop online for the best technology, fashion, furniture and more products. Free shipping on purchases over $1000 and easy returns. Experience the best online shopping in Argentina with shop.ar.",
  keywords: ["ecommerce", "online store", "shopping", "argentina"],
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shop.ar",
    title: "Shop.ar | Online Store",
    description: "Modern online store from Argentina",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="bg-gradient-dark min-h-screen text-white antialiased">
        {children}
      </body>
    </html>
  );
}
