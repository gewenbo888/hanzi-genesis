import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import { LangProvider } from "@/lib/i18n";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://hanzi-genesis.psyverse.fun"),
  title: "Hanzi Genesis · 汉字源流",
  description:
    "A civilization-scale, bilingual atlas of Chinese characters: how Hanzi emerged from oracle bones, evolved across nine scripts, encoded meaning and sound, shaped cognition, ran empires, and bound East Asian civilization together for over three thousand years.",
  keywords: [
    "Chinese characters", "Hanzi", "oracle bone script", "甲骨文", "seal script", "clerical script",
    "evolution of Chinese writing", "radicals", "六书", "calligraphy", "East Asian writing", "kanji", "hanja", "chữ Nôm",
    "history of writing", "logographic writing", "汉字", "汉字源流", "文字学", "书法", "汉字文化圈",
  ],
  authors: [{ name: "Gewenbo", url: "https://psyverse.fun" }],
  alternates: { canonical: "/", languages: { en: "/", "zh-CN": "/", "x-default": "/" } },
  openGraph: {
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Hanzi Genesis · 汉字源流" }],
    title: "Hanzi Genesis · 汉字源流",
    description: "How Chinese characters became one of humanity's longest-running systems for storing memory, compressing meaning, and preserving civilization.",
    url: "https://hanzi-genesis.psyverse.fun/",
    siteName: "Psyverse", type: "website",
    locale: "en_US", alternateLocale: ["zh_CN"],
  },
  twitter: {
    images: ["/twitter-image.png"],
    card: "summary_large_image",
    title: "Hanzi Genesis",
    description: "A bilingual atlas of Chinese characters — origins, evolution, structure, philosophy, and civilization impact.",
  },
  robots: { index: true, follow: true },
  other: { "theme-color": "#0c0a08" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Spectral:wght@300;400;500;600&family=Ma+Shan+Zheng&family=Noto+Serif+SC:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Hanzi Genesis",
              description:
                "A civilization-scale bilingual atlas of the origins, evolution, structure, philosophy, and civilization impact of Chinese characters.",
              url: "https://hanzi-genesis.psyverse.fun/",
              inLanguage: ["en", "zh-CN"],
              author: { "@type": "Person", name: "Gewenbo", url: "https://psyverse.fun/" },
              publisher: { "@type": "Organization", name: "Psyverse", url: "https://psyverse.fun/" },
            }),
          }}
        />
      </head>
      <body className="relative min-h-screen overflow-x-hidden">
        <LangProvider>
          <div className="relative z-10 flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </LangProvider>
        <Script src="https://analytics-dashboard-two-blue.vercel.app/tracker.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
