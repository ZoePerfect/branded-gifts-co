import type { Metadata } from "next";
import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Branded Gifts Co. - Premium Corporate Gifting & Merchandise",
  description: "Premium corporate gifts, minimalist packaging, and global delivery — thoughtfully curated for modern brands.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>)
 {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}