import type { Metadata } from "next";
import { Suspense } from "react";
import ColorSpotResultContent from "@templates/ColorSpotResultContent";

export const metadata: Metadata = {
  title: "절대 색감 테스트 결과 | 스피드 게임",
  description: "절대 색감 테스트 클리어 단계와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "절대 색감 테스트 결과",
    description: "절대 색감 테스트 클리어 단계와 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/color-spot/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-color-spot.jpg",
        width: 800,
        height: 800,
        alt: "절대 색감 테스트",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "절대 색감 테스트 결과",
    description: "절대 색감 테스트 클리어 단계와 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-color-spot.jpg"],
  },
};

export default function ColorSpotResult() {
  return (
    <Suspense>
      <ColorSpotResultContent />
    </Suspense>
  );
}
