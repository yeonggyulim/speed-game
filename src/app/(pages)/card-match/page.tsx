import type { Metadata } from "next";
import CardMatchContent from "@templates/CardMatchContent";

const PATH = "/card-match";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "기억의 카드 짝맞추기";
const DESCRIPTION =
  "45초 안에 4×4 카드 16장을 뒤집어 같은 그림 8쌍을 모두 맞히는 기억력 스피드 게임. 빨리 클리어할수록 남은 시간이 점수 보너스가 되며, S~D 등급에 도전할 수 있습니다.";
const OG_DESCRIPTION =
  "45초 안에 카드 16장에서 같은 그림 8쌍을 찾아내는 기억력 스피드 게임. 남은 시간이 점수 보너스!";
const IMAGE = "/og-card-match.jpg";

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

export default function CardMatch() {
  return <CardMatchContent />;
}
