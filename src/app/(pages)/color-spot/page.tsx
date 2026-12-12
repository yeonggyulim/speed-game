import type { Metadata } from "next";
import ColorSpotContent from "@templates/ColorSpotContent";

export const metadata: Metadata = {
  title: "절대 색감 테스트 | 스피드 게임",
  description:
    "20초 동안 미세하게 다른 색깔 타일 1개를 찾아내는 절대 색감 테스트. 단계가 오를수록 넓어지는 격자 속에서 당신의 색감 한계에 도전해 보세요.",
  openGraph: {
    title: "절대 색감 테스트",
    description:
      "20초 동안 미세하게 다른 색깔 타일 1개를 찾아내는 절대 색감 테스트.",
    url: "/color-spot",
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
    title: "절대 색감 테스트",
    description:
      "20초 동안 미세하게 다른 색깔 타일 1개를 찾아내는 절대 색감 테스트.",
    images: ["/og-color-spot.jpg"],
  },
};

export default function ColorSpot() {
  return <ColorSpotContent />;
}
