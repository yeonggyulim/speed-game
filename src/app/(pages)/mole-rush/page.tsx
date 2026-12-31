import type { Metadata } from "next";
import MoleRushContent from "@templates/MoleRushContent";

const PATH = "/mole-rush";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "두더지 스피드 잡기";
const DESCRIPTION =
  "20초 동안 3×3 구멍에서 올라오는 두더지를 최대한 많이 잡는 스피드 게임. 잡은 마리 수로 S~D 등급에 도전하고, 빈 구멍을 누르면 남은 시간이 0.8초 깎입니다.";
const OG_DESCRIPTION =
  "20초 동안 3×3 구멍에서 올라오는 두더지를 최대한 많이 잡는 스피드 게임.";
const IMAGE = "/og-mole-rush.jpg";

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

export default function MoleRush() {
  return <MoleRushContent />;
}
