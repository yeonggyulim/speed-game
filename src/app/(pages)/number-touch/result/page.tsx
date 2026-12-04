import type { Metadata } from "next";
import { Suspense } from "react";
import NumberTouchResultContent from "@templates/NumberTouchResultContent";

export const metadata: Metadata = {
  title: "1 to 25 스피드 터치 결과 | 스피드 게임",
  description: "1 to 25 스피드 터치 기록과 등급을 확인하고 친구에게 공유해 보세요.",
};

export default function NumberTouchResult() {
  return (
    <Suspense>
      <NumberTouchResultContent />
    </Suspense>
  );
}
