import type { Metadata } from "next";
import { Suspense } from "react";
import StroopResultContent from "@templates/StroopResultContent";

export const metadata: Metadata = {
  title: "색깔 스트룹 테스트 결과 | 스피드 게임",
  description: "색깔 스트룹 테스트 기록과 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "색깔 스트룹 테스트 결과",
    description: "색깔 스트룹 테스트 기록과 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/stroop/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-stroop.jpg",
        width: 800,
        height: 800,
        alt: "색깔 스트룹 테스트",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "색깔 스트룹 테스트 결과",
    description: "색깔 스트룹 테스트 기록과 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-stroop.jpg"],
  },
};

export default function StroopResult() {
  return (
    <Suspense>
      <StroopResultContent />
    </Suspense>
  );
}
