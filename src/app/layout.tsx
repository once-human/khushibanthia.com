import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Khushi Banthia - Product Designer",
  description: "Portfolio of Khushi Banthia - Product Designer with a passion for creating beautiful, functional experiences",
  keywords: ["product designer", "UX", "UI", "design", "portfolio", "khushi banthia"],
  authors: [{ name: "Khushi Banthia" }],
  creator: "Khushi Banthia",
  openGraph: {
    title: "Khushi Banthia - Product Designer",
    description: "Portfolio of Khushi Banthia - Product Designer with a passion for creating beautiful, functional experiences",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-black text-white overflow-x-hidden`}
      >
        {children}
      </body>
    </html>
  );
}
