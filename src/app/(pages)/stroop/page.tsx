import type { Metadata } from "next";
import StroopContent from "@templates/StroopContent";

export const metadata: Metadata = {
  title: "색깔 스트룹 테스트 | 스피드 게임",
  description:
    "글자의 뜻에 속지 말고 칠해진 색을 고르는 색깔 스트룹 테스트. 20문제 기록과 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "색깔 스트룹 테스트",
    description:
      "글자의 뜻에 속지 말고 칠해진 색을 고르는 색깔 스트룹 테스트. 20문제 총 기록으로 등급이 정해집니다.",
    url: "/stroop",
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
    title: "색깔 스트룹 테스트",
    description:
      "글자의 뜻에 속지 말고 칠해진 색을 고르는 색깔 스트룹 테스트. 20문제 총 기록으로 등급이 정해집니다.",
    images: ["/og-stroop.jpg"],
  },
};

export default function Stroop() {
  return <StroopContent />;
}
