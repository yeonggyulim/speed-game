import type { Metadata } from "next";
import ColorSpotContent from "@templates/ColorSpotContent";

const PATH = "/color-spot";
const SITE_URL = "https://speed-game-test.netlify.app";
const TITLE = "절대 색감 테스트";
const DESCRIPTION =
  "20초 동안 미세하게 다른 색깔 타일 1개를 찾아내는 절대 색감 테스트. 3×3에서 6×6까지 넓어지는 격자 속에서 당신의 색감 한계에 도전해 보세요.";
const OG_DESCRIPTION =
  "20초 동안 미세하게 다른 색깔 타일 1개를 찾아내는 절대 색감 테스트.";
const IMAGE = "/og-color-spot.jpg";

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

export default function ColorSpot() {
  return <ColorSpotContent />;
}
