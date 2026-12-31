import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@organisms/JsonLd";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import { CONTACT_EMAIL, SITE_URL } from "../../lib/site";

export const metadata: Metadata = {
  title: "문의하기",
  description:
    "스피드 게임의 버그 제보, 게임 제안, 광고·제휴, 개인정보 관련 문의 방법을 안내합니다. 문의는 이메일로 받으며, 버그 제보 시 함께 보내면 좋은 정보를 정리했습니다.",
  alternates: {
    canonical: `${SITE_URL}/contact`,
  },
  openGraph: {
    title: "문의하기 | 스피드 게임",
    description:
      "버그 제보, 게임 제안, 광고·제휴, 개인정보 문의 방법과 제보 시 함께 보내면 좋은 정보를 안내합니다.",
    url: `${SITE_URL}/contact`,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-touch.jpg",
        width: 800,
        height: 800,
        alt: "스피드 게임 문의하기",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "문의하기 | 스피드 게임",
    description:
      "버그 제보, 게임 제안, 광고·제휴, 개인정보 문의 방법을 안내합니다.",
    images: ["/og-number-touch.jpg"],
  },
};

const sectionTitleClass = "text-xl font-bold mb-3";
const bodyClass = "text-sm leading-6 text-gray-300";
const listClass = "mt-2 space-y-1.5 pl-5 list-disc text-sm leading-6 text-gray-300";
const linkClass = "text-blue-400 underline underline-offset-2 hover:text-blue-300";

export default function ContactPage() {
  const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "스피드 게임 문의하기",
    description: "스피드 게임의 버그 제보, 게임 제안, 광고·제휴, 개인정보 관련 문의 안내입니다.",
    url: `${SITE_URL}/contact`,
    inLanguage: "ko",
    isPartOf: {
      "@type": "WebSite",
      name: "스피드 게임",
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "Organization",
      name: "스피드 게임",
      url: SITE_URL,
      email: CONTACT_EMAIL,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: CONTACT_EMAIL,
        availableLanguage: "ko",
      },
    },
  };

  return (
    <div>
      <JsonLd data={contactJsonLd} />

      <section className="bg-blue-900 text-center py-8 px-4">
        <nav aria-label="breadcrumb" className="mb-3 text-xs text-blue-200">
          <Link href="/" className="hover:text-white underline underline-offset-2">
            홈
          </Link>
          <span className="mx-1.5">/</span>
          <span>문의하기</span>
        </nav>
        <Heading level={1} className="text-4xl font-bold mb-3">
          문의하기
        </Heading>
        <Text className="text-lg text-blue-100">Contact</Text>
      </section>

      <section className="bg-black py-12">
        <div className="mx-auto max-w-2xl px-4 text-left">
          <div className="rounded-2xl border border-blue-800 bg-blue-950/40 px-5 py-5 text-center">
            <p className="text-sm text-gray-300">모든 문의는 이메일로 받습니다.</p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-2 inline-block break-all text-xl font-bold text-blue-400 underline underline-offset-4 hover:text-blue-300"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-2 text-xs text-gray-500">
              운영자: 스피드 게임 운영자 · 보통 영업일 기준 2~3일 안에 확인합니다.
            </p>
          </div>

          <div className="mt-10 space-y-10">
            <div>
              <Heading level={2} className={sectionTitleClass}>
                이런 문의를 받습니다
              </Heading>
              <ul className={listClass}>
                <li>
                  <strong className="text-gray-200">버그 제보</strong> — 점수가 저장되지 않거나, 버튼이
                  눌리지 않거나, 화면이 잘못 표시되는 경우
                </li>
                <li>
                  <strong className="text-gray-200">게임 제안·의견</strong> — 새로 추가했으면 하는
                  게임, 규칙이나 난이도에 대한 의견
                </li>
                <li>
                  <strong className="text-gray-200">광고·제휴</strong> — 광고 게재, 콘텐츠 제휴, 협업
                  제안
                </li>
                <li>
                  <strong className="text-gray-200">개인정보 관련 요청</strong> — 쿠키·광고 설정 등{" "}
                  <Link href="/privacy" className={linkClass}>
                    개인정보처리방침
                  </Link>
                  에 관한 열람·삭제·처리 정지 요청
                </li>
                <li>
                  <strong className="text-gray-200">부적절한 광고 신고</strong> — 화면을 가리거나
                  게임과 무관한 광고
                </li>
              </ul>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                버그를 알려 줄 때 함께 보내 주세요
              </Heading>
              <Text className={bodyClass}>
                아래 내용을 함께 적어 주시면 문제를 재현해 원인을 찾기가 훨씬 수월합니다.
              </Text>
              <ol className="mt-2 space-y-1.5 pl-5 list-decimal text-sm leading-6 text-gray-300">
                <li>게임 이름 (예: 반응 속도 테스트, 리듬 박자 챌린지)</li>
                <li>기기와 운영체제 (예: 아이폰 15 / iOS 18, 갤럭시 S24 / 안드로이드 15, 윈도우 PC)</li>
                <li>브라우저 이름과 버전 (예: 크롬, 사파리, 엣지)</li>
                <li>어떤 순간에 무슨 일이 있었는지 (버튼을 눌렀는데 반응이 없었다 등)</li>
                <li>가능하면 화면 스크린샷</li>
              </ol>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                광고·제휴 문의
              </Heading>
              <Text className={bodyClass}>
                사이트는 개인이 운영하는 무료 게임 사이트로, Google AdSense와 카카오 애드핏 광고를
                통해 운영됩니다. 제휴나 협업을 제안하실 때는 회사·서비스 소개, 제안 내용, 원하는
                일정을 간단히 적어 이메일로 보내 주세요. 검토 후 가능한 범위 안에서 답변드립니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                답변에 대해
              </Heading>
              <Text className={bodyClass}>
                문의는 확인하는 순서대로 답변드리며, 모든 이메일에 즉시 답변드리기는 어렵습니다.
                같은 내용이 반복되는 문의는{" "}
                <Link href="/faq" className={linkClass}>
                  자주 묻는 질문
                </Link>
                을 먼저 확인해 주시면 궁금증이 바로 풀리는 경우가 많습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                관련 페이지
              </Heading>
              <ul className={listClass}>
                <li>
                  <Link href="/faq" className={linkClass}>
                    자주 묻는 질문(FAQ)
                  </Link>
                </li>
                <li>
                  <Link href="/about" className={linkClass}>
                    사이트 소개
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className={linkClass}>
                    개인정보처리방침
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className={linkClass}>
                    이용약관
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
