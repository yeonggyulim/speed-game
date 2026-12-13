import type { Metadata } from "next";
import { Suspense } from "react";
import MoleRushResultContent from "@templates/MoleRushResultContent";

export const metadata: Metadata = {
  title: "두더지 스피드 잡기 결과 | 스피드 게임",
  description: "두더지 스피드 잡기 결과와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "두더지 스피드 잡기 결과",
    description: "두더지 스피드 잡기 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/mole-rush/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-mole-rush.jpg",
        width: 800,
        height: 800,
        alt: "두더지 스피드 잡기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "두더지 스피드 잡기 결과",
    description: "두더지 스피드 잡기 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-mole-rush.jpg"],
  },
};

export default function MoleRushResult() {
  return (
    <Suspense>
      <MoleRushResultContent />
    </Suspense>
  );
}
