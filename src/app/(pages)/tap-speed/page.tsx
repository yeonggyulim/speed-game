import type { Metadata } from "next";
import TapSpeedContent from "@templates/TapSpeedContent";

export const metadata: Metadata = {
  title: "10초 광클 챌린지 | 스피드 게임",
  description:
    "10초 동안 화면을 최대한 많이 두드려 총 터치 수와 초당 터치 수(CPS)를 재는 10초 광클 챌린지. 실시간 게이지와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "10초 광클 챌린지",
    description:
      "10초 동안 화면을 최대한 많이 두드려 총 터치 수와 초당 터치 수(CPS)를 재는 게임. 터치 수로 등급이 정해집니다.",
    url: "/tap-speed",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-tap-speed.jpg",
        width: 800,
        height: 800,
        alt: "10초 광클 챌린지",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "10초 광클 챌린지",
    description:
      "10초 동안 화면을 최대한 많이 두드려 총 터치 수와 초당 터치 수(CPS)를 재는 게임. 터치 수로 등급이 정해집니다.",
    images: ["/og-tap-speed.jpg"],
  },
};

export default function TapSpeed() {
  return <TapSpeedContent />;
}
