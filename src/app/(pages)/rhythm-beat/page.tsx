import type { Metadata } from "next";
import RhythmBeatContent from "@templates/RhythmBeatContent";

export const metadata: Metadata = {
  title: "리듬 박자 챌린지 | 스피드 게임",
  description:
    "24개의 박자가 판정선에 닿는 순간 터치해 박자 감각을 재는 리듬 게임. PERFECT·GREAT·GOOD 판정과 콤보, 총점 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "리듬 박자 챌린지",
    description:
      "일정한 간격으로 흘러오는 박자를 판정선에 정확히 맞춰 터치하는 리듬 게임. 판정과 콤보로 점수가 정해집니다.",
    url: "/rhythm-beat",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-rhythm-beat.jpg",
        width: 800,
        height: 800,
        alt: "리듬 박자 챌린지",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "리듬 박자 챌린지",
    description:
      "일정한 간격으로 흘러오는 박자를 판정선에 정확히 맞춰 터치하는 리듬 게임. 판정과 콤보로 점수가 정해집니다.",
    images: ["/og-rhythm-beat.jpg"],
  },
};

export default function RhythmBeat() {
  return <RhythmBeatContent />;
}
