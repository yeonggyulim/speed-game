import Link from "next/link";
import { getGame, guidesForGame } from "../../lib/site";

interface RelatedContentProps {
  /** 현재 게임의 slug (예: "reaction") */
  game: string;
}

/**
 * 게임페이지 하단에 관련 가이드 1~2편과 다른 추천 게임 3종을 안내합니다.
 * 게임 로직에는 관여하지 않는 순수 링크 영역입니다.
 */
const RelatedContent: React.FC<RelatedContentProps> = ({ game }) => {
  const current = getGame(game);
  if (!current) return null;

  const guides = guidesForGame(game).slice(0, 2);
  const otherGames = current.related
    .map((slug) => getGame(slug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="bg-gray-950 border-t border-gray-800 py-10">
      <div className="mx-auto max-w-2xl px-4 text-left">
        {guides.length > 0 && (
          <div>
            <h2 className="text-lg font-bold mb-3">관련 가이드</h2>
            <ul className="space-y-3">
              {guides.map((guide) => (
                <li key={guide.slug}>
                  <Link
                    href={guide.path}
                    className="block rounded-xl border border-gray-800 bg-gray-900/60 px-4 py-3 hover:border-blue-500 transition-colors"
                  >
                    <span className="block text-sm font-semibold text-blue-400">
                      {guide.title}
                    </span>
                    <span className="mt-1 block text-xs leading-5 text-gray-400">
                      {guide.description}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className={guides.length > 0 ? "mt-8" : ""}>
          <h2 className="text-lg font-bold mb-3">다른 게임 추천</h2>
          <ul className="grid gap-3 sm:grid-cols-3">
            {otherGames.map((item) => (
              <li key={item.slug}>
                <Link
                  href={item.path}
                  className="block h-full rounded-xl border border-gray-800 bg-gray-900/60 px-4 py-3 hover:border-blue-500 transition-colors"
                >
                  <span className="block text-sm font-semibold text-white">
                    {item.name}
                  </span>
                  <span className="mt-1 block text-xs leading-5 text-gray-400">
                    {item.summary}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 text-sm">
          <Link
            href="/guides"
            className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
          >
            모든 게임 가이드 보기
          </Link>
          <span className="mx-2 text-gray-600">·</span>
          <Link
            href="/"
            className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
          >
            전체 게임 목록
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RelatedContent;
