import type { Metadata } from "next";
import TargetTapContent from "@templates/TargetTapContent";

const PATH = "/target-tap";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "스피드 타겟 터치";
const DESCRIPTION =
  "20초 동안 나타나는 빨간 타겟을 최대한 빠르게 터치하는 스피드 타겟 터치 테스트. 콤보가 쌓일수록 점수 배율이 올라가며, 명중 수와 평균 반응 속도로 등급을 확인할 수 있습니다.";
const OG_DESCRIPTION =
  "20초 동안 나타나는 타겟을 최대한 빠르게 터치하는 스피드 타겟 터치 테스트. 명중 수로 등급이 정해집니다.";
const IMAGE = "/og-target-tap.jpg";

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

export default function TargetTap() {
  return <TargetTapContent />;
}
