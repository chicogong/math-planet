import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { Sidebar } from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Math Planet - Aimake Universe",
  description: "Kids math learning games",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <div className="flex h-screen w-full bg-[#030310] overflow-hidden text-slate-200 selection:bg-indigo-500/30 font-sans">
          <Sidebar />
          <div className="flex-1 min-w-0 flex flex-col h-full overflow-y-auto overflow-x-hidden relative">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
