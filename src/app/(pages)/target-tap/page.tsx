import type { Metadata } from "next";
import TargetTapContent from "@templates/TargetTapContent";

export const metadata: Metadata = {
  title: "스피드 타겟 터치 | 스피드 게임",
  description:
    "20초 동안 나타나는 타겟을 최대한 빠르게 터치하는 스피드 타겟 터치 테스트. 명중 수와 콤보, 평균 반응 속도로 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "스피드 타겟 터치",
    description:
      "20초 동안 나타나는 타겟을 최대한 빠르게 터치하는 스피드 타겟 터치 테스트. 명중 수로 등급이 정해집니다.",
    url: "/target-tap",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-target-tap.jpg",
        width: 800,
        height: 800,
        alt: "스피드 타겟 터치",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "스피드 타겟 터치",
    description:
      "20초 동안 나타나는 타겟을 최대한 빠르게 터치하는 스피드 타겟 터치 테스트. 명중 수로 등급이 정해집니다.",
    images: ["/og-target-tap.jpg"],
  },
};

export default function TargetTap() {
  return <TargetTapContent />;
}
