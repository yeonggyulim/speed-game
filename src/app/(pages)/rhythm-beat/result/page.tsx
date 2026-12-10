import type { Metadata } from "next";
import { Suspense } from "react";
import RhythmBeatResultContent from "@templates/RhythmBeatResultContent";

export const metadata: Metadata = {
  title: "리듬 박자 챌린지 결과 | 스피드 게임",
  description: "리듬 박자 챌린지 점수와 판정, 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "리듬 박자 챌린지 결과",
    description: "리듬 박자 챌린지 점수와 판정, 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/rhythm-beat/result",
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
    title: "리듬 박자 챌린지 결과",
    description: "리듬 박자 챌린지 점수와 판정, 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-rhythm-beat.jpg"],
  },
};

export default function RhythmBeatResult() {
  return (
    <Suspense>
      <RhythmBeatResultContent />
    </Suspense>
  );
}
