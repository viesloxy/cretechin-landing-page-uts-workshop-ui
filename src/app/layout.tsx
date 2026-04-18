import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  axes: ["opsz"],
});

export const metadata: Metadata = {
  title: "CreTechin - Unlock Your Digital Potential",
  description: "CreTechin is an EdTech platform that bridges the gap between academic theory and industry practice. Learn Creative, Technology, and Business skills.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-sans antialiased bg-[#000] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
