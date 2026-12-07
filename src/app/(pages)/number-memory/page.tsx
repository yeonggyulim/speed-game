import type { Metadata } from "next";
import NumberMemoryContent from "@templates/NumberMemoryContent";

export const metadata: Metadata = {
  title: "순간 숫자 암기 | 스피드 게임",
  description:
    "1.2~1.8초만 보이는 숫자를 기억해 입력하는 순간 숫자 암기 테스트. 3자리부터 시작해 최고 자릿수와 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "순간 숫자 암기",
    description:
      "1.2~1.8초만 보이는 숫자를 기억해 입력하는 순간 숫자 암기 테스트. 3자리부터 시작해 최고 자릿수로 등급이 정해집니다.",
    url: "/number-memory",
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
    title: "순간 숫자 암기",
    description:
      "1.2~1.8초만 보이는 숫자를 기억해 입력하는 순간 숫자 암기 테스트. 3자리부터 시작해 최고 자릿수로 등급이 정해집니다.",
    images: ["/og-number-memory.jpg"],
  },
};

export default function NumberMemory() {
  return <NumberMemoryContent />;
}
