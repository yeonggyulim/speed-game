import type { Metadata } from "next";
import CardMatchContent from "@templates/CardMatchContent";

export const metadata: Metadata = {
  title: "기억의 카드 짝맞추기 | 스피드 게임",
  description:
    "45초 안에 4×4 카드 16장을 뒤집어 같은 그림 8쌍을 모두 맞히는 기억력 스피드 게임. 빨리 클리어할수록 남은 시간이 점수 보너스가 됩니다.",
  openGraph: {
    title: "기억의 카드 짝맞추기",
    description:
      "45초 안에 카드 16장에서 같은 그림 8쌍을 찾아내는 기억력 스피드 게임. 남은 시간이 점수 보너스!",
    url: "/card-match",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-card-match.jpg",
        width: 800,
        height: 800,
        alt: "기억의 카드 짝맞추기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "기억의 카드 짝맞추기",
    description:
      "45초 안에 카드 16장에서 같은 그림 8쌍을 찾아내는 기억력 스피드 게임. 남은 시간이 점수 보너스!",
    images: ["/og-card-match.jpg"],
  },
};

export default function CardMatch() {
  return <CardMatchContent />;
}
