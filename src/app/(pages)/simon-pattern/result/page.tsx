import type { Metadata } from "next";
import { Suspense } from "react";
import SimonPatternResultContent from "@templates/SimonPatternResultContent";

export const metadata: Metadata = {
  title: "사이먼 패턴 기억 결과 | 스피드 게임",
  description: "사이먼 패턴 기억 결과와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "사이먼 패턴 기억 결과",
    description: "사이먼 패턴 기억 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/simon-pattern/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-simon-pattern.jpg",
        width: 800,
        height: 800,
        alt: "사이먼 패턴 기억",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "사이먼 패턴 기억 결과",
    description: "사이먼 패턴 기억 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-simon-pattern.jpg"],
  },
};

export default function SimonPatternResult() {
  return (
    <Suspense>
      <SimonPatternResultContent />
    </Suspense>
  );
}
