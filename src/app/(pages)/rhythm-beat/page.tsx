import type { Metadata } from "next";
import RhythmBeatContent from "@templates/RhythmBeatContent";

const PATH = "/rhythm-beat";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "리듬 박자 챌린지";
const DESCRIPTION =
  "24개의 박자가 판정선에 닿는 순간 터치해 박자 감각을 재는 리듬 게임. PERFECT(±45ms)·GREAT(±100ms)·GOOD(±160ms) 판정과 콤보, 총점 등급을 확인하고 친구에게 공유해 보세요.";
const OG_DESCRIPTION =
  "일정한 간격으로 흘러오는 박자를 판정선에 정확히 맞춰 터치하는 리듬 게임. 판정과 콤보로 점수가 정해집니다.";
const IMAGE = "/og-rhythm-beat.jpg";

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

export default function RhythmBeat() {
  return <RhythmBeatContent />;
}
