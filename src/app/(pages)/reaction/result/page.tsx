import type { Metadata } from "next";
import { Suspense } from "react";
import ReactionResultContent from "@templates/ReactionResultContent";

export const metadata: Metadata = {
    title: "반응 속도 테스트 결과 | 스피드 게임",
    description: "반응 속도 테스트 결과를 확인하고 친구에게 공유해 보세요.",
    openGraph: {
        title: "반응 속도 테스트 결과",
        description: "반응 속도 테스트 결과를 확인하고 친구에게 공유해 보세요.",
        url: "/reaction/result",
        siteName: "스피드 게임",
        type: "website",
        locale: "ko_KR",
        images: [
            {
                url: "/og-reaction.jpg",
                width: 800,
                height: 800,
                alt: "반응 속도 테스트",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "반응 속도 테스트 결과",
        description: "반응 속도 테스트 결과를 확인하고 친구에게 공유해 보세요.",
        images: ["/og-reaction.jpg"],
    },
};

export default function ReactionResult() {
    return <Suspense><ReactionResultContent /></Suspense>;
}
