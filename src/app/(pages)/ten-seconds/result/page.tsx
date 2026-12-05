import type { Metadata } from "next";
import { Suspense } from "react";
import TenSecondsResultContent from "@templates/TenSecondsResultContent";

export const metadata: Metadata = {
  title: "10초 감각 테스트 결과 | 스피드 게임",
  description: "10초 감각 테스트 기록과 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "10초 감각 테스트 결과",
    description: "10초 감각 테스트 기록과 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/ten-seconds/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-ten-seconds.jpg",
        width: 800,
        height: 800,
        alt: "10초 감각 테스트",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "10초 감각 테스트 결과",
    description: "10초 감각 테스트 기록과 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-ten-seconds.jpg"],
  },
};

export default function TenSecondsResult() {
  return (
    <Suspense>
      <TenSecondsResultContent />
    </Suspense>
  );
}
