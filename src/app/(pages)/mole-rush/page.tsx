import type { Metadata } from "next";
import MoleRushContent from "@templates/MoleRushContent";

export const metadata: Metadata = {
  title: "두더지 스피드 잡기 | 스피드 게임",
  description:
    "20초 동안 3×3 구멍에서 올라오는 두더지를 최대한 많이 잡는 스피드 게임. 잡은 마리 수로 S~D 등급에 도전해 보세요.",
  openGraph: {
    title: "두더지 스피드 잡기",
    description:
      "20초 동안 3×3 구멍에서 올라오는 두더지를 최대한 많이 잡는 스피드 게임.",
    url: "/mole-rush",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-mole-rush.jpg",
        width: 800,
        height: 800,
        alt: "두더지 스피드 잡기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "두더지 스피드 잡기",
    description:
      "20초 동안 3×3 구멍에서 올라오는 두더지를 최대한 많이 잡는 스피드 게임.",
    images: ["/og-mole-rush.jpg"],
  },
};

export default function MoleRush() {
  return <MoleRushContent />;
}
