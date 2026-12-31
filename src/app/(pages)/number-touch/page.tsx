import type { Metadata } from "next";
import NumberTouchContent from "@templates/NumberTouchContent";

const PATH = "/number-touch";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "1 to 25 스피드 터치";
const DESCRIPTION =
  "5×5 격자에 흩어진 숫자를 1부터 25까지 순서대로 누르는 스피드 터치 게임. 순서를 건너뛰면 0.5초 패널티가 붙으며, 기록과 S~D 등급을 확인하고 친구에게 공유할 수 있습니다.";
const OG_DESCRIPTION =
  "1부터 25까지 숫자를 순서대로 누르는 5×5 스피드 터치 게임. 기록과 등급(S~D)에 도전해 보세요.";
const IMAGE = "/og-number-touch.jpg";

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

export default function NumberTouch() {
  return <NumberTouchContent />;
}
