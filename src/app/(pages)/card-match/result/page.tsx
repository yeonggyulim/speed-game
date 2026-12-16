import type { Metadata } from "next";
import { Suspense } from "react";
import CardMatchResultContent from "@templates/CardMatchResultContent";

export const metadata: Metadata = {
  title: "기억의 카드 짝맞추기 결과 | 스피드 게임",
  description: "기억의 카드 짝맞추기 결과와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "기억의 카드 짝맞추기 결과",
    description: "기억의 카드 짝맞추기 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/card-match/result",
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
    title: "기억의 카드 짝맞추기 결과",
    description: "기억의 카드 짝맞추기 결과와 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-card-match.jpg"],
  },
};

export default function CardMatchResult() {
  return (
    <Suspense>
      <CardMatchResultContent />
    </Suspense>
  );
}
