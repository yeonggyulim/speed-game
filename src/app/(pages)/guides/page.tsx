import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@organisms/JsonLd";
import { GAMES, GUIDES, SITE_NAME, SITE_URL } from "../../lib/site";

export const metadata: Metadata = {
  title: "게임 가이드",
  description:
    "반응 속도, 스트룹 효과, 작업기억 청킹, 10초 감각과 리듬 박자, 모바일과 PC 기록 비교까지. 스피드 게임 15종을 더 정확하게 즐기고 기록을 올리는 방법을 담은 가이드 모음입니다.",
  alternates: {
    canonical: `${SITE_URL}/guides`,
  },
  openGraph: {
    title: "게임 가이드 | 스피드 게임",
    description:
      "반응 속도, 스트룹 효과, 작업기억, 시간·리듬 감각, 기기 비교까지. 스피드 게임 기록을 올리는 방법을 담은 가이드 모음입니다.",
    url: `${SITE_URL}/guides`,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-touch.jpg",
        width: 800,
        height: 800,
        alt: "스피드 게임 가이드",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "게임 가이드 | 스피드 게임",
    description:
      "반응 속도, 스트룹 효과, 작업기억, 시간·리듬 감각, 기기 비교까지. 스피드 게임 기록을 올리는 방법을 담은 가이드 모음입니다.",
    images: ["/og-number-touch.jpg"],
  },
};

export default function GuidesPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "스피드 게임 가이드",
    description:
      "스피드 게임 15종의 원리와 기록을 올리는 방법을 설명하는 가이드 모음입니다.",
    url: `${SITE_URL}/guides`,
    inLanguage: "ko",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    hasPart: GUIDES.map((guide) => ({
      "@type": "Article",
      headline: guide.title,
      description: guide.description,
      url: `${SITE_URL}${guide.path}`,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "게임 가이드", item: `${SITE_URL}/guides` },
    ],
  };

  return (
    <div>
      <JsonLd data={collectionJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <section className="bg-blue-900 text-center py-8 px-4">
        <nav aria-label="breadcrumb" className="mb-3 text-xs text-blue-200">
          <Link href="/" className="hover:text-white underline underline-offset-2">
            홈
          </Link>
          <span className="mx-1.5">/</span>
          <span>게임 가이드</span>
        </nav>
        <h1 className="mb-3 text-3xl font-bold sm:text-4xl">게임 가이드</h1>
        <p className="mx-auto max-w-2xl text-sm leading-6 text-blue-100">
          각 게임이 무엇을 재는지, 숫자 하나가 어디서 만들어지는지, 그리고 기록을 올리려면 무엇을
          바꿔야 하는지 정리한 글 모음입니다. 모든 수치는 이 사이트 게임의 실제 규칙을 기준으로
          썼습니다.
        </p>
      </section>

      <section className="bg-black py-12">
        <div className="mx-auto max-w-3xl px-4">
          <ul className="space-y-4">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={guide.path}
                  className="block rounded-2xl border border-gray-800 bg-gray-900/60 px-5 py-5 transition-colors hover:border-blue-500"
                >
                  <span className="text-xs font-semibold text-blue-400">
                    {guide.category} · 읽는 시간 약 {guide.readingMinutes}분
                  </span>
                  <span className="mt-2 block text-lg font-bold text-white">
                    {guide.title}
                  </span>
                  <span className="mt-2 block text-sm leading-6 text-gray-400">
                    {guide.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-12 border-t border-gray-800 pt-8">
            <h2 className="mb-4 text-xl font-bold">게임별로 바로 가기</h2>
            <ul className="grid gap-2 sm:grid-cols-2">
              {GAMES.map((game) => (
                <li key={game.slug}>
                  <Link
                    href={game.path}
                    className="block rounded-lg border border-gray-800 px-3 py-2 text-sm text-gray-300 hover:border-blue-500 hover:text-white"
                  >
                    {game.name}
                    <span className="ml-2 text-xs text-gray-500">{game.category}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 text-sm">
            <Link
              href="/faq"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              자주 묻는 질문
            </Link>
            <span className="mx-2 text-gray-600">·</span>
            <Link
              href="/about"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              사이트 소개
            </Link>
            <span className="mx-2 text-gray-600">·</span>
            <Link
              href="/"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              게임하러 가기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
