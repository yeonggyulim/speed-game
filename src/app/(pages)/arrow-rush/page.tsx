import type { Metadata } from "next";
import ArrowRushContent from "@templates/ArrowRushContent";

const PATH = "/arrow-rush";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "화살표 러시";
const DESCRIPTION =
  "20초 동안 화면에 뜨는 화살표를 보고 같은 방향을 빠르게 누르는 스피드 게임. 빨간 화살표는 반대로 눌러야 하며, 콤보와 속도 보너스로 S~D 등급에 도전해 보세요.";
const OG_DESCRIPTION =
  "20초 동안 화살표 방향을 빠르게 입력하는 순발력 게임. 빨간 화살표는 반대로!";
const IMAGE = "/og-arrow-rush.jpg";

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

export default function ArrowRush() {
  return <ArrowRushContent />;
}
