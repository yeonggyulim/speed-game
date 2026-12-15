import type { Metadata } from "next";
import { Suspense } from "react";
import MathRushResultContent from "@templates/MathRushResultContent";

export const metadata: Metadata = {
  title: "암산 연산 러시 결과 | 스피드 게임",
  description: "암산 연산 러시 결과와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "암산 연산 러시 결과",
    description: "암산 연산 러시 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/math-rush/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-math-rush.jpg",
        width: 800,
        height: 800,
        alt: "암산 연산 러시",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "암산 연산 러시 결과",
    description: "암산 연산 러시 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-math-rush.jpg"],
  },
};

export default function MathRushResult() {
  return (
    <Suspense>
      <MathRushResultContent />
    </Suspense>
  );
}
