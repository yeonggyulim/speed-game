import type { Metadata } from "next";
import { Suspense } from "react";
import RpsRushResultContent from "@templates/RpsRushResultContent";

export const metadata: Metadata = {
  title: "청개구리 가위바위보 결과 | 스피드 게임",
  description: "청개구리 가위바위보 총 소요시간과 등급을 확인하고 친구에게 공유해 보세요.",
  openGraph: {
    title: "청개구리 가위바위보 결과",
    description: "청개구리 가위바위보 총 소요시간과 등급을 확인하고 친구에게 공유해 보세요.",
    url: "/rps-rush/result",
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-rps-rush.jpg",
        width: 800,
        height: 800,
        alt: "청개구리 가위바위보",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "청개구리 가위바위보 결과",
    description: "청개구리 가위바위보 총 소요시간과 등급을 확인하고 친구에게 공유해 보세요.",
    images: ["/og-rps-rush.jpg"],
  },
};

export default function RpsRushResult() {
  return (
    <Suspense>
      <RpsRushResultContent />
    </Suspense>
  );
}
