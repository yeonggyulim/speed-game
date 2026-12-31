import type { Metadata } from "next";
import SimonPatternContent from "@templates/SimonPatternContent";

const PATH = "/simon-pattern";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "사이먼 패턴 기억";
const DESCRIPTION =
  "네 개의 패드가 차례로 켜지는 순서를 기억하고 그대로 따라 누르는 패턴 기억 스피드 게임. 한 라운드를 완성할 때마다 순서가 하나씩 길어지고, 15개까지 완성하면 완주입니다.";
const OG_DESCRIPTION =
  "빛나는 패드의 순서를 기억하고 그대로 따라 누르는 패턴 기억 스피드 게임. 순서가 하나씩 길어집니다!";
const IMAGE = "/og-simon-pattern.jpg";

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

export default function SimonPattern() {
  return <SimonPatternContent />;
}
