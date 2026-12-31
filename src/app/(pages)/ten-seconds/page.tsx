import type { Metadata } from "next";
import TenSecondsContent from "@templates/TenSecondsContent";

const PATH = "/ten-seconds";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "10초 감각 테스트";
const DESCRIPTION =
  "타이머 없이 10.00초를 세어 정확히 멈추는 10초 감각 테스트. 세 번의 오차 평균으로 S~D 등급을 확인하고 친구에게 공유해 보세요.";
const OG_DESCRIPTION =
  "타이머 없이 10.00초를 세어 정확히 멈추는 시간 감각 테스트. 세 번의 오차 평균으로 등급이 정해집니다.";
const IMAGE = "/og-ten-seconds.jpg";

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

export default function TenSeconds() {
  return <TenSecondsContent />;
}
