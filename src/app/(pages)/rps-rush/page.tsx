import type { Metadata } from "next";
import RpsRushContent from "@templates/RpsRushContent";

export const metadata: Metadata = {
  title: "청개구리 가위바위보 | 스피드 게임",
  description:
    "‘이겨라!’와 ‘져라!’ 지시어에 맞춰 20문제를 가장 빠르게 돌파하는 청개구리 가위바위보 게임. 순간적인 인지 판단력과 반사 신경을 테스트해 보세요.",
  openGraph: {
    title: "청개구리 가위바위보",
    description:
      "‘이겨라!’와 ‘져라!’ 지시어에 맞춰 20문제를 가장 빠르게 돌파하는 청개구리 가위바위보 게임.",
    url: "/rps-rush",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-rps-rush.jpg",
        width: 800,
        height: 800,
        alt: "청개구리 가위바위보",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "청개구리 가위바위보",
    description:
      "‘이겨라!’와 ‘져라!’ 지시어에 맞춰 20문제를 가장 빠르게 돌파하는 청개구리 가위바위보 게임.",
    images: ["/og-rps-rush.jpg"],
  },
};

export default function RpsRush() {
  return <RpsRushContent />;
}
