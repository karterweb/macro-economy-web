import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "한국 거시경제 건전성 대시보드",
  description: "사모신용 및 테크 섹터 변동성에 따른 시스템 리스크 모니터링",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}>
      <body className="flex flex-col lg:flex-row h-screen w-full bg-[#0a0e17] overflow-hidden text-[#f0f4f8] selection:bg-blue-500/30">
        <Sidebar />
        <main className="flex-1 flex flex-col h-full overflow-hidden relative pb-[68px] lg:pb-0">
          {children}
        </main>
      </body>
    </html>
  );
}
