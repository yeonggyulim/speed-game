import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@organisms/NavBar";
import Footer from "@organisms/Footer";
import JsonLd from "@organisms/JsonLd";
import { GoogleAnalytics } from "@next/third-parties/google";
import KaKaoAdFit from "@organisms/KaKaoAdFit";
import KaKaoScript from "@organisms/KaKaoScript";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "./lib/site";

const HOME_TITLE =
  "스피드 게임 | 반응 속도·순간 판단·기억력 무료 미니게임 15종";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "스피드 게임",
    "반응 속도 테스트",
    "순간 판단",
    "기억력 테스트",
    "무료 미니게임",
    "브라우저 게임",
    "스트룹 테스트",
    "10초 감각 테스트",
  ],
  openGraph: {
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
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
    title: HOME_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-number-touch.jpg"],
  },
  verification: {
    google: "0zb3O-_c81yqRYVLi9vm0yDq3rqW7iQcVnrCGdynCnI",
  },
  other: {
    'naver-site-verification': 'abdc6064da9400e80442e96f822c69ed92f9c44e',
  }
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: SITE_NAME,
  alternateName: "Speed Game",
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  inLanguage: "ko",
  publisher: {
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
  },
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
        <JsonLd data={websiteJsonLd} />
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
