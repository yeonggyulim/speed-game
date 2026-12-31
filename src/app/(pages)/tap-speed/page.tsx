import type { Metadata } from "next";
import TapSpeedContent from "@templates/TapSpeedContent";

const PATH = "/tap-speed";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "10초 광클 챌린지";
const DESCRIPTION =
  "10초 동안 화면을 최대한 많이 두드려 총 터치 수와 초당 터치 수(CPS)를 재는 10초 광클 챌린지. 실시간 게이지와 S~D 등급을 확인하고 친구에게 공유해 보세요.";
const OG_DESCRIPTION =
  "10초 동안 화면을 최대한 많이 두드려 총 터치 수와 초당 터치 수(CPS)를 재는 게임. 터치 수로 등급이 정해집니다.";
const IMAGE = "/og-tap-speed.jpg";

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

export default function TapSpeed() {
  return <TapSpeedContent />;
}
