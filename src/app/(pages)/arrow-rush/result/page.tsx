import type { Metadata } from "next";
import { Suspense } from "react";
import ArrowRushResultContent from "@templates/ArrowRushResultContent";

export const metadata: Metadata = {
  title: "화살표 러시 결과 | 스피드 게임",
  description: "화살표 러시 결과와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "화살표 러시 결과",
    description: "화살표 러시 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/arrow-rush/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-arrow-rush.jpg",
        width: 800,
        height: 800,
        alt: "화살표 러시",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "화살표 러시 결과",
    description: "화살표 러시 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-arrow-rush.jpg"],
  },
};

export default function ArrowRushResult() {
  return (
    <Suspense>
      <ArrowRushResultContent />
    </Suspense>
  );
}
