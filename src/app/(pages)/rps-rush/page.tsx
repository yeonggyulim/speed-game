import type { Metadata } from "next";
import RpsRushContent from "@templates/RpsRushContent";

const PATH = "/rps-rush";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "청개구리 가위바위보";
const DESCRIPTION =
  "‘이겨라!’와 ‘져라!’ 지시어에 맞춰 20문제를 가장 빠르게 돌파하는 청개구리 가위바위보 게임. 오답 패널티 1초가 더해지며, 순간적인 인지 판단력과 반사 신경을 테스트해 보세요.";
const OG_DESCRIPTION =
  "‘이겨라!’와 ‘져라!’ 지시어에 맞춰 20문제를 가장 빠르게 돌파하는 청개구리 가위바위보 게임.";
const IMAGE = "/og-rps-rush.jpg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    title: TITLE,
    description: OG_DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: IMAGE,
        width: 800,
        height: 800,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [IMAGE],
  },
};

export default function RpsRush() {
  return <RpsRushContent />;
}
