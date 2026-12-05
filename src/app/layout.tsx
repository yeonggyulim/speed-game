import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@organisms/NavBar";
import Footer from "@organisms/Footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import KaKaoAdFit from "@organisms/KaKaoAdFit";
import KaKaoScript from "@organisms/KaKaoScript";

const SITE_URL = "https://speed-game-test.netlify.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "스피드 게임",
  description: "스피드 게임을 플레이 하기 위한 사이트입니다.",
  openGraph: {
    title: "스피드 게임",
    description: "스피드 게임을 플레이 하기 위한 사이트입니다.",
    url: SITE_URL,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-touch.jpg",
        width: 800,
        height: 800,
        alt: "스피드 게임",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "스피드 게임",
    description: "스피드 게임을 플레이 하기 위한 사이트입니다.",
    images: ["/og-number-touch.jpg"],
  },
  verification: {
    google: "0zb3O-_c81yqRYVLi9vm0yDq3rqW7iQcVnrCGdynCnI",
  },
  other: {
    'naver-site-verification': 'abdc6064da9400e80442e96f822c69ed92f9c44e',
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9862498556434831"
          crossOrigin="anonymous"
        />
      </head>
      <body className="bg-black text-white flex flex-col min-h-screen">
        <KaKaoScript />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <KaKaoAdFit />
        <Footer />
        <GoogleAnalytics gaId="G-QYNCFZY3CS" />
      </body>
    </html>
  );
}
