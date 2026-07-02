import "./globals.css";

import { Inter, Sora } from "next/font/google";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ali Hassan | AI Engineer",
  description:
    "AI Engineer specializing in LLMs, RAG Systems, Machine Learning, Deep Learning, and Full-Stack AI Development.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sora.variable} scroll-smooth`}
    >
      <body className="font-sans bg-[#050816] text-white antialiased">
        {children}
      </body>
    </html>
  );
}