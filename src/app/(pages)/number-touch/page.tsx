import type { Metadata } from "next";
import NumberTouchContent from "@templates/NumberTouchContent";

export const metadata: Metadata = {
  title: "1 to 25 스피드 터치 | 스피드 게임",
  description:
    "1부터 25까지 숫자를 순서대로 누르는 스피드 터치 게임. 기록과 등급을 확인하고 친구에게 공유해 보세요.",
};

export default function NumberTouch() {
  return <NumberTouchContent />;
}
