import type { Metadata } from "next";
import { Suspense } from "react";
import TapSpeedResultContent from "@templates/TapSpeedResultContent";

export const metadata: Metadata = {
  title: "10초 광클 챌린지 결과 | 스피드 게임",
  description: "10초 광클 챌린지 터치 수와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "10초 광클 챌린지 결과",
    description: "10초 광클 챌린지 터치 수와 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/tap-speed/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-tap-speed.jpg",
        width: 800,
        height: 800,
        alt: "10초 광클 챌린지",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "10초 광클 챌린지 결과",
    description: "10초 광클 챌린지 터치 수와 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-tap-speed.jpg"],
  },
};

export default function TapSpeedResult() {
  return (
    <Suspense>
      <TapSpeedResultContent />
    </Suspense>
  );
}
