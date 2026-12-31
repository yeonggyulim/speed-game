import type { Metadata } from "next";
import StroopContent from "@templates/StroopContent";

const PATH = "/stroop";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "색깔 스트룹 테스트";
const DESCRIPTION =
  "글자의 뜻에 속지 말고 칠해진 색을 고르는 색깔 스트룹 테스트. 오답 패널티 1초가 더해진 20문제 총 기록과 S~D 등급을 확인하고 친구에게 공유해 보세요.";
const OG_DESCRIPTION =
  "글자의 뜻에 속지 말고 칠해진 색을 고르는 색깔 스트룹 테스트. 20문제 총 기록으로 등급이 정해집니다.";
const IMAGE = "/og-stroop.jpg";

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

export default function Stroop() {
  return <StroopContent />;
}
