import type { Metadata } from "next";
import TenSecondsContent from "@templates/TenSecondsContent";

export const metadata: Metadata = {
  title: "10초 감각 테스트 | 스피드 게임",
  description:
    "10.00초를 세어 정확히 멈추는 시간 감각 테스트. 세 번의 오차 합으로 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "10초 감각 테스트",
    description: "10.00초를 세어 정확히 멈추는 시간 감각 테스트. 세 번의 오차 합으로 등급이 정해집니다.",
    url: "/ten-seconds",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-ten-seconds.jpg",
        width: 800,
        height: 800,
        alt: "10초 감각 테스트",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "10초 감각 테스트",
    description: "10.00초를 세어 정확히 멈추는 시간 감각 테스트. 세 번의 오차 합으로 등급이 정해집니다.",
    images: ["/og-ten-seconds.jpg"],
  },
};

export default function TenSeconds() {
  return <TenSecondsContent />;
}
