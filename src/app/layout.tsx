import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ScrollToTopButton } from "@/components/ScrollToTopButton";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Simulasi CAT CPNS 2026 | Latihan SKD, Materi & Tryout BKN",
  description:
    "Platform simulasi Computer Assisted Test (CAT) CPNS 2026 lengkap dengan modul materi SKD (TWK, TIU, TKP), contoh soal, timer, penanda ragu-ragu, dan penilaian Passing Grade resmi.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 font-sans">
        {children}
        <ScrollToTopButton />
      </body>
    </html>
  );
}
