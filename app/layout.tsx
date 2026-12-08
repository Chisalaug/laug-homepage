import type { Metadata, Viewport } from "next";

import { KekeDock } from "@/components/keke-chat";
import { PageTransitionProvider } from "@/components/p5/page-transition";
import { BackToTop } from "@/components/ui/back-to-top";
import { ReadingProgress } from "@/components/ui/reading-progress";
import { ScrollHint } from "@/components/ui/scroll-hint";
import { SITE } from "@/lib/site";

import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: SITE.name,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  authors: [{ name: "laug" }],
  keywords: [
    "LAUG的小屋",
    "laug",
    "千咲酱",
    "动漫区UP主",
    "旅行摄影",
    "科技数码",
  ],
  icons: {
    icon: "/images/icon.svg",
    shortcut: "/images/icon.svg",
    apple: "/images/icon.svg",
  },
  openGraph: {
    title: SITE.name,
    description: SITE.description,
    type: "website",
    locale: "zh_CN",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0B0C",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-[100svh] antialiased">
        <PageTransitionProvider>
          {children}
          <ScrollHint />
          <BackToTop />
          <ReadingProgress />
          <KekeDock />
        </PageTransitionProvider>
      </body>
    </html>
  );
}
