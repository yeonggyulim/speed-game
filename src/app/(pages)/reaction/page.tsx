import type { Metadata } from "next";
import ReactionContent from "@templates/ReactionContent";

const PATH = "/reaction";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "반응 속도 테스트";
const DESCRIPTION =
  "화면이 초록색으로 바뀌는 순간 클릭해 반응 시간을 재는 무료 반응 속도 테스트. 2~3초 무작위 대기 뒤 3회 측정의 평균을 밀리초(ms)로 보여 주고, 최고 기록과 비교할 수 있습니다.";
const OG_DESCRIPTION =
  "화면이 초록색으로 바뀌는 순간 클릭! 3회 평균 반응 시간을 밀리초(ms)로 재는 무료 반응 속도 테스트.";
const IMAGE = "/og-reaction.jpg";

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

export default function Reaction() {
  return <ReactionContent />;
}
