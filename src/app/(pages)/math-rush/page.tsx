import type { Metadata } from "next";
import MathRushContent from "@templates/MathRushContent";

const PATH = "/math-rush";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "암산 연산 러시";
const DESCRIPTION =
  "20초 동안 화면에 뜨는 계산식의 정답을 보기 네 개 중에서 골라 빠르게 푸는 암산 스피드 게임. 4문제를 맞힐 때마다 난이도가 올라가며, 콤보와 속도 보너스가 점수에 붙습니다.";
const OG_DESCRIPTION =
  "20초 동안 계산식의 정답을 골라 푸는 암산 스피드 게임. 4문제마다 난이도가 올라갑니다.";
const IMAGE = "/og-math-rush.jpg";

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

export default function MathRush() {
  return <MathRushContent />;
}
