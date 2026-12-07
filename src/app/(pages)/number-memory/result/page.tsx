import type { Metadata } from "next";
import { Suspense } from "react";
import NumberMemoryResultContent from "@templates/NumberMemoryResultContent";

export const metadata: Metadata = {
  title: "순간 숫자 암기 결과 | 스피드 게임",
  description: "순간 숫자 암기 기록과 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "순간 숫자 암기 결과",
    description: "순간 숫자 암기 기록과 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/number-memory/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-memory.jpg",
        width: 800,
        height: 800,
        alt: "순간 숫자 암기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "순간 숫자 암기 결과",
    description: "순간 숫자 암기 기록과 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-number-memory.jpg"],
  },
};

export default function NumberMemoryResult() {
  return (
    <Suspense>
      <NumberMemoryResultContent />
    </Suspense>
  );
}
