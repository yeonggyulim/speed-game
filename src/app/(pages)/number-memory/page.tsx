import type { Metadata } from "next";
import NumberMemoryContent from "@templates/NumberMemoryContent";

const PATH = "/number-memory";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "순간 숫자 암기";
const DESCRIPTION =
  "1.2~1.8초만 보이는 숫자를 기억해 입력하는 순간 숫자 암기 테스트. 3자리부터 시작해 맞힐 때마다 한 자리씩 늘어나며, 최고 자릿수와 S~D 등급을 확인할 수 있습니다.";
const OG_DESCRIPTION =
  "1.2~1.8초만 보이는 숫자를 기억해 입력하는 순간 숫자 암기 테스트. 3자리부터 시작해 최고 자릿수로 등급이 정해집니다.";
const IMAGE = "/og-number-memory.jpg";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}${PATH}`,
  },
  openGraph: {
    title: TITLE,
    description: OG_DESCRIPTION,
    url: `${SITE_URL}${PATH}`,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: IMAGE,
        width: 800,
        height: 800,
        alt: TITLE,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
    images: [IMAGE],
  },
};

export default function NumberMemory() {
  return <NumberMemoryContent />;
}
