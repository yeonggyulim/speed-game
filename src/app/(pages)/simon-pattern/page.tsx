import type { Metadata } from "next";
import SimonPatternContent from "@templates/SimonPatternContent";

export const metadata: Metadata = {
  title: "사이먼 패턴 기억 | 스피드 게임",
  description:
    "네 개의 패드가 차례로 켜지는 순서를 기억하고 그대로 따라 누르는 패턴 기억 스피드 게임. 한 라운드를 완성할 때마다 순서가 하나씩 길어지고, 15개까지 완성하면 완주!",
  openGraph: {
    title: "사이먼 패턴 기억",
    description:
      "빛나는 패드의 순서를 기억하고 그대로 따라 누르는 패턴 기억 스피드 게임. 순서가 하나씩 길어집니다!",
    url: "/simon-pattern",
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
    title: "사이먼 패턴 기억",
    description:
      "빛나는 패드의 순서를 기억하고 그대로 따라 누르는 패턴 기억 스피드 게임. 순서가 하나씩 길어집니다!",
    images: ["/og-simon-pattern.jpg"],
  },
};

export default function SimonPattern() {
  return <SimonPatternContent />;
}
