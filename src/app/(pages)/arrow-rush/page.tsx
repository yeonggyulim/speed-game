import type { Metadata } from "next";
import ArrowRushContent from "@templates/ArrowRushContent";

export const metadata: Metadata = {
  title: "화살표 러시 | 스피드 게임",
  description:
    "20초 동안 화면에 뜨는 화살표를 보고 같은 방향을 빠르게 누르는 스피드 게임. 빨간 화살표는 반대로! 점수로 S~D 등급에 도전해 보세요.",
  openGraph: {
    title: "화살표 러시",
    description:
      "20초 동안 화살표 방향을 빠르게 입력하는 순발력 게임. 빨간 화살표는 반대로!",
    url: "/arrow-rush",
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
    title: "화살표 러시",
    description:
      "20초 동안 화살표 방향을 빠르게 입력하는 순발력 게임. 빨간 화살표는 반대로!",
    images: ["/og-arrow-rush.jpg"],
  },
};

export default function ArrowRush() {
  return <ArrowRushContent />;
}
