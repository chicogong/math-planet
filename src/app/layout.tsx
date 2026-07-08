import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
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
import { ServiceWorkerRegistration } from "@/components/ServiceWorkerRegistration";

export const metadata: Metadata = {
  metadataBase: new URL("https://math.aimake.cc"),
  title: {
    default: "Math Planet | 数学星球",
    template: "%s | Math Planet",
  },
  description: "面向 3-12 岁孩子的数学思维小游戏：数感、运算、空间、逻辑和生活数学，无广告、免登录、低压力练习。",
  alternates: {
    canonical: "/",
  },
  applicationName: "Math Planet",
  appleWebApp: {
    capable: true,
    title: "Math Planet",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
  icons: {
    icon: "/icon?size=512",
    apple: "/apple-icon?size=180",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Math Planet | 数学星球",
    description: "把数学思维变成一场星际游戏。",
    url: "https://math.aimake.cc",
    siteName: "Math Planet",
    locale: "zh_CN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0284c7",
  colorScheme: "light",
};

import { AimakeOrbit } from "@/components/AimakeOrbit";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <a href="#main-content" className="skip-link">
          跳到主要内容
        </a>
        <div className="flex h-screen w-full bg-sky-50 overflow-hidden text-slate-900 selection:bg-sky-300/40 font-sans">
          <Sidebar />
          <div id="main-content" tabIndex={-1} className="flex-1 min-w-0 flex flex-col h-full overflow-y-auto overflow-x-hidden relative outline-none">
            {children}
          </div>
        </div>
        <ServiceWorkerRegistration />
        <Analytics />
        <AimakeOrbit />
      </body>
    </html>
  );
}
