import Link from "next/link";
import JsonLd from "@organisms/JsonLd";
import {
  GUIDES,
  SITE_NAME,
  SITE_URL,
  getGame,
  getGuide,
} from "../../lib/site";

interface GuidePageProps {
  slug: string;
  children: React.ReactNode;
}

const formatDate = (iso: string) => iso.replace(/-/g, ". ");

/**
 * 가이드 아티클 공통 레이아웃.
 * 헤더(브레드크럼·제목), 본문(children), 관련 게임, 다른 가이드, Article/BreadcrumbList JSON-LD를 출력합니다.
 */
const GuidePage: React.FC<GuidePageProps> = ({ slug, children }) => {
  const guide = getGuide(slug);

  if (!guide) {
    return null;
  }

  const games = guide.games
    .map((gameSlug) => getGame(gameSlug))
    .filter((game): game is NonNullable<typeof game> => Boolean(game));

  const otherGuides = GUIDES.filter((item) => item.slug !== slug);

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.description,
    inLanguage: "ko",
    datePublished: guide.publishedAt,
    dateModified: guide.updatedAt,
    articleSection: guide.category,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${SITE_URL}${guide.path}`,
    },
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    image: `${SITE_URL}/og-number-touch.jpg`,
    about: games.map((game) => ({
      "@type": "Thing",
      name: game.name,
      url: `${SITE_URL}${game.path}`,
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "홈",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "게임 가이드",
        item: `${SITE_URL}/guides`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.shortTitle,
        item: `${SITE_URL}${guide.path}`,
      },
    ],
  };

  return (
    <article>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <header className="bg-blue-900 text-center py-8 px-4">
        <nav aria-label="breadcrumb" className="mb-3 text-xs text-blue-200">
          <Link href="/" className="hover:text-white underline underline-offset-2">
            홈
          </Link>
          <span className="mx-1.5">/</span>
          <Link href="/guides" className="hover:text-white underline underline-offset-2">
            게임 가이드
          </Link>
          <span className="mx-1.5">/</span>
          <span>{guide.category}</span>
        </nav>
        <h1 className="mx-auto mb-3 max-w-2xl text-2xl font-bold leading-snug sm:text-3xl">
          {guide.title}
        </h1>
        <p className="mx-auto max-w-2xl text-sm leading-6 text-blue-100">
          {guide.description}
        </p>
        <p className="mt-4 text-xs text-blue-200">
          {guide.category} · 읽는 시간 약 {guide.readingMinutes}분 · 최종 수정{" "}
          {formatDate(guide.updatedAt)}
        </p>
      </header>

      <section className="bg-black py-10 sm:py-12">
        <div className="mx-auto max-w-2xl px-4 text-left">
          <div className="guide-body">{children}</div>

          {games.length > 0 && (
            <div className="mt-12 border-t border-gray-800 pt-8">
              <h2 className="mb-3 text-lg font-bold">이 가이드에서 다루는 게임</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {games.map((game) => (
                  <li key={game.slug}>
                    <Link
                      href={game.path}
                      className="block h-full rounded-xl border border-gray-800 bg-gray-900/60 px-4 py-3 transition-colors hover:border-blue-500"
                    >
                      <span className="block text-sm font-semibold text-white">
                        {game.name}
                      </span>
                      <span className="mt-1 block text-xs leading-5 text-gray-400">
                        {game.summary}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-10 border-t border-gray-800 pt-8">
            <h2 className="mb-3 text-lg font-bold">다른 가이드</h2>
            <ul className="space-y-3">
              {otherGuides.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={item.path}
                    className="block rounded-xl border border-gray-800 bg-gray-900/60 px-4 py-3 transition-colors hover:border-blue-500"
                  >
                    <span className="block text-sm font-semibold text-blue-400">
                      {item.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-gray-400">
                      {item.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm">
              <Link
                href="/guides"
                className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
              >
                가이드 전체 목록
              </Link>
              <span className="mx-2 text-gray-600">·</span>
              <Link
                href="/"
                className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
              >
                게임하러 가기
              </Link>
            </p>
          </div>
        </div>
      </section>
    </article>
  );
};

export default GuidePage;
