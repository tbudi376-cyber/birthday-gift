import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "🎂 Happy Birthday! — Gosok untuk Lihat Kejutan",
  description:
    "Ada kejutan spesial menunggumu! Gosok layar untuk melihat ucapan ulang tahun yang penuh cinta.",
  keywords: ["birthday", "scratch card", "surprise", "gift"],
  openGraph: {
    title: "🎂 Happy Birthday! — Ada Kejutan Untukmu",
    description: "Gosok layar untuk melihat kejutan spesial...",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}
