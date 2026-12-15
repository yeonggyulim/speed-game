import type { Metadata } from "next";
import MathRushContent from "@templates/MathRushContent";

export const metadata: Metadata = {
  title: "암산 연산 러시 | 스피드 게임",
  description:
    "20초 동안 화면에 뜨는 계산식의 정답을 보기 네 개 중에서 골라 빠르게 푸는 암산 스피드 게임. 단계가 올라갈수록 어려워지는 연산에 도전해 보세요.",
  openGraph: {
    title: "암산 연산 러시",
    description:
      "20초 동안 계산식의 정답을 골라 푸는 암산 스피드 게임. 4문제마다 난이도가 올라갑니다.",
    url: "/math-rush",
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
    title: "암산 연산 러시",
    description:
      "20초 동안 계산식의 정답을 골라 푸는 암산 스피드 게임. 4문제마다 난이도가 올라갑니다.",
    images: ["/og-math-rush.jpg"],
  },
};

export default function MathRush() {
  return <MathRushContent />;
}
