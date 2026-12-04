import type { Metadata } from "next";
import { Suspense } from "react";
import NumberTouchResultContent from "@templates/NumberTouchResultContent";

export const metadata: Metadata = {
  title: "1 to 25 스피드 터치 결과 | 스피드 게임",
  description: "1 to 25 스피드 터치 기록과 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "1 to 25 스피드 터치 결과",
    description: "1 to 25 스피드 터치 기록과 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/number-touch/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-touch.jpg",
        width: 800,
        height: 800,
        alt: "1 to 25 스피드 터치",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "1 to 25 스피드 터치 결과",
    description: "1 to 25 스피드 터치 기록과 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-number-touch.jpg"],
  },
};

export default function NumberTouchResult() {
  return (
    <Suspense>
      <NumberTouchResultContent />
    </Suspense>
  );
}
