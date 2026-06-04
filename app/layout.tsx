import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "AI Radar - AI 工具情报站",
    template: "%s | AI Radar",
  },
  description:
    "发现最好的 AI 工具。AI Radar 为你精选 ChatGPT、Claude、Midjourney 等 24+ 款顶级 AI 工具，涵盖聊天、图像、视频、编程、写作等领域。",
  keywords: [
    "AI工具",
    "人工智能",
    "ChatGPT",
    "Claude",
    "Midjourney",
    "AI导航",
    "AI工具推荐",
  ],
  authors: [{ name: "AI Radar" }],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    url: "https://ai-radar.vercel.app",
    siteName: "AI Radar",
    title: "AI Radar - AI 工具情报站",
    description: "发现最好的 AI 工具。精选 24+ 款顶级 AI 工具。",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Radar - AI 工具情报站",
    description: "发现最好的 AI 工具。精选 24+ 款顶级 AI 工具。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body
        className={`${inter.className} flex min-h-screen flex-col bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
