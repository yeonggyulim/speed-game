import type { Metadata } from "next";
import { Suspense } from "react";
import TargetTapResultContent from "@templates/TargetTapResultContent";

export const metadata: Metadata = {
  title: "스피드 타겟 터치 결과 | 스피드 게임",
  description: "스피드 타겟 터치 점수와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "스피드 타겟 터치 결과",
    description: "스피드 타겟 터치 점수와 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/target-tap/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-target-tap.jpg",
        width: 800,
        height: 800,
        alt: "스피드 타겟 터치",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "스피드 타겟 터치 결과",
    description: "스피드 타겟 터치 점수와 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-target-tap.jpg"],
  },
};

export default function TargetTapResult() {
  return (
    <Suspense>
      <TargetTapResultContent />
    </Suspense>
  );
}
