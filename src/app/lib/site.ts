export const SITE_URL = "https://speed-game-test.netlify.app";
export const SITE_NAME = "스피드 게임";
export const SITE_DESCRIPTION =
  "회원가입 없이 브라우저에서 바로 즐기는 무료 스피드 게임 모음입니다. 반응 속도, 순간 판단, 시간 감각, 기억력, 손가락 속도를 측정하는 15종 미니게임과 각 게임을 잘하는 방법을 담은 가이드를 제공합니다.";
export const CONTACT_EMAIL = "scv0128@gmail.com";
export const SITE_PUBLISHED_AT = "2026-12-04";
export const SITE_UPDATED_AT = "2026-12-31";

export interface GameMeta {
  slug: string;
  name: string;
  path: string;
  category: string;
  /** 카드용 한 줄 설명 */
  summary: string;
  /** 한 판에 걸리는 대략적인 시간 */
  duration: string;
  image: string;
  /** 관련 콘텐츠용 다른 게임 3종 */
  related: string[];
}

export const GAMES: GameMeta[] = [
  {
    slug: "reaction",
    name: "반응 속도 테스트",
    path: "/reaction",
    category: "반응 속도",
    summary: "초록색으로 바뀌는 순간 클릭해 3회 평균 반응 시간(ms)을 잽니다.",
    duration: "약 15초 (3회 측정)",
    image: "/og-reaction.jpg",
    related: ["target-tap", "mole-rush", "tap-speed"],
  },
  {
    slug: "number-touch",
    name: "1 to 25 스피드 터치",
    path: "/number-touch",
    category: "시각 탐색·손가락 속도",
    summary: "5×5 격자에 흩어진 숫자를 1부터 25까지 순서대로 누릅니다.",
    duration: "약 15~35초",
    image: "/og-number-touch.jpg",
    related: ["target-tap", "tap-speed", "color-spot"],
  },
  {
    slug: "ten-seconds",
    name: "10초 감각 테스트",
    path: "/ten-seconds",
    category: "시간 감각",
    summary: "타이머 없이 10.00초를 세어 정확한 순간에 멈춥니다.",
    duration: "약 30초 (3회 측정)",
    image: "/og-ten-seconds.jpg",
    related: ["rhythm-beat", "reaction", "number-memory"],
  },
  {
    slug: "stroop",
    name: "색깔 스트룹 테스트",
    path: "/stroop",
    category: "순간 판단·집중",
    summary: "글자의 뜻은 무시하고 칠해진 색을 고릅니다. 20문제",
    duration: "약 20~30초",
    image: "/og-stroop.jpg",
    related: ["arrow-rush", "rps-rush", "color-spot"],
  },
  {
    slug: "number-memory",
    name: "순간 숫자 암기",
    path: "/number-memory",
    category: "기억력",
    summary: "1.2~1.8초 보이는 숫자를 외워 입력합니다. 맞히면 한 자리씩 늘어납니다.",
    duration: "약 30초",
    image: "/og-number-memory.jpg",
    related: ["card-match", "simon-pattern", "math-rush"],
  },
  {
    slug: "target-tap",
    name: "스피드 타겟 터치",
    path: "/target-tap",
    category: "반응 속도",
    summary: "20초 동안 나타나는 빨간 타겟을 최대한 빠르게 누릅니다.",
    duration: "20초",
    image: "/og-target-tap.jpg",
    related: ["reaction", "mole-rush", "number-touch"],
  },
  {
    slug: "tap-speed",
    name: "10초 광클 챌린지",
    path: "/tap-speed",
    category: "손가락 속도",
    summary: "10초 동안 화면을 최대한 많이 두드려 총터치 수와 CPS를 잽니다.",
    duration: "10초",
    image: "/og-tap-speed.jpg",
    related: ["target-tap", "number-touch", "mole-rush"],
  },
  {
    slug: "rhythm-beat",
    name: "리듬 박자 챌린지",
    path: "/rhythm-beat",
    category: "리듬·타이밍",
    summary: "24개의 박자를 판정선에 맞춰 터치합니다. PERFECT는 ±45ms.",
    duration: "약 20초",
    image: "/og-rhythm-beat.jpg",
    related: ["ten-seconds", "tap-speed", "reaction"],
  },
  {
    slug: "rps-rush",
    name: "청개구리 가위바위보",
    path: "/rps-rush",
    category: "순간 판단·집중",
    summary: "‘이겨라!’와 ‘져라!’ 지시어에 맞는 손을 20문제 동안 빠르게 냅니다.",
    duration: "약 15~25초",
    image: "/og-rps-rush.jpg",
    related: ["arrow-rush", "stroop", "reaction"],
  },
  {
    slug: "color-spot",
    name: "절대 색감 테스트",
    path: "/color-spot",
    category: "색 지각",
    summary: "20초 동안 미세하게 다른 색 타일 하나를 찾아냅니다.",
    duration: "20초",
    image: "/og-color-spot.jpg",
    related: ["number-touch", "stroop", "card-match"],
  },
  {
    slug: "mole-rush",
    name: "두더지 스피드 잡기",
    path: "/mole-rush",
    category: "반응 속도",
    summary: "20초 동안 3×3 구멍에서 올라오는 두더지를 최대한 많이 잡습니다.",
    duration: "20초",
    image: "/og-mole-rush.jpg",
    related: ["target-tap", "reaction", "arrow-rush"],
  },
  {
    slug: "arrow-rush",
    name: "화살표 러시",
    path: "/arrow-rush",
    category: "순간 판단·집중",
    summary: "20초 동안 화살표 방향을 누릅니다. 빨간 화살표만 반대로!",
    duration: "20초",
    image: "/og-arrow-rush.jpg",
    related: ["rps-rush", "stroop", "math-rush"],
  },
  {
    slug: "math-rush",
    name: "암산 연산 러시",
    path: "/math-rush",
    category: "암산",
    summary: "20초 동안 계산식의 정답을 보기 네 개 중에서 고릅니다.",
    duration: "20초",
    image: "/og-math-rush.jpg",
    related: ["number-memory", "arrow-rush", "stroop"],
  },
  {
    slug: "card-match",
    name: "기억의 카드 짝맞추기",
    path: "/card-match",
    category: "기억력",
    summary: "45초 안에 4×4 카드 16장에서 같은 그림 8쌍을 모두 맞힙니다.",
    duration: "최대 45초",
    image: "/og-card-match.jpg",
    related: ["simon-pattern", "number-memory", "color-spot"],
  },
  {
    slug: "simon-pattern",
    name: "사이먼 패턴 기억",
    path: "/simon-pattern",
    category: "기억력",
    summary: "네 개의 패드가 켜지는 순서를 기억해 그대로 따라 누릅니다.",
    duration: "약 40~90초",
    image: "/og-simon-pattern.jpg",
    related: ["card-match", "number-memory", "rhythm-beat"],
  },
];

export function getGame(slug: string): GameMeta | undefined {
  return GAMES.find((game) => game.slug === slug);
}

export interface GuideMeta {
  slug: string;
  path: string;
  title: string;
  /** 내비게이션·카드에 쓰는 짧은 제목 */
  shortTitle: string;
  description: string;
  category: string;
  readingMinutes: number;
  publishedAt: string;
  updatedAt: string;
  /** 이 가이드가 다루는 게임 slug (첫 번째가 대표 게임) */
  games: string[];
}

export const GUIDES: GuideMeta[] = [
  {
    slug: "reaction-speed-science",
    path: "/guides/reaction-speed-science",
    title: "반응 속도(ms)의 원리와 현실적인 기록 기준",
    shortTitle: "반응 속도 원리와 기록 기준",
    description:
      "화면이 바뀐 뒤 클릭까지 걸리는 밀리초가 어디서 만들어지는지, 성인 평균 200~250ms 같은 기준이 어떻게 나오는지, 기기와 컨디션이 기록에 얼마나 영향을 주는지 설명합니다.",
    category: "반응 속도",
    readingMinutes: 5,
    publishedAt: SITE_UPDATED_AT,
    updatedAt: SITE_UPDATED_AT,
    games: ["reaction", "target-tap", "mole-rush", "arrow-rush"],
  },
  {
    slug: "stroop-effect-and-focus",
    path: "/guides/stroop-effect-and-focus",
    title: "스트룹 효과와 순간 판단: 스트룹·화살표 러시·청개구리 가위바위보 전략",
    shortTitle: "스트룹 효과와 순간 판단 전략",
    description:
      "글자를 읽으려는 뇌의 습관이 색 고르기를 늦추는 스트룹 효과를 설명하고, 스트룹 테스트·화살표 러시·청개구리 가위바위보에서 규칙을 빠르게 적용하는 방법을 다룹니다.",
    category: "순간 판단·집중",
    readingMinutes: 6,
    publishedAt: SITE_UPDATED_AT,
    updatedAt: SITE_UPDATED_AT,
    games: ["stroop", "arrow-rush", "rps-rush"],
  },
  {
    slug: "short-term-memory-chunking",
    path: "/guides/short-term-memory-chunking",
    title: "작업기억 청킹으로 숫자 암기·카드 짝맞추기·사이먼 패턴 기록 올리기",
    shortTitle: "작업기억 청킹과 기억력 게임",
    description:
      "작업기억의 용량과 덩어리 묶기(청킹) 원리를 바탕으로, 순간 숫자 암기·기억의 카드 짝맞추기·사이먼 패턴 기억의 실제 규칙에 맞춘 공략을 정리했습니다.",
    category: "기억력",
    readingMinutes: 6,
    publishedAt: SITE_UPDATED_AT,
    updatedAt: SITE_UPDATED_AT,
    games: ["number-memory", "card-match", "simon-pattern", "math-rush"],
  },
  {
    slug: "time-and-rhythm-perception",
    path: "/guides/time-and-rhythm-perception",
    title: "10초 감각과 리듬 박자 정확도 높이는 법",
    shortTitle: "10초 감각·리듬 박자 정확도",
    description:
      "내부 시계가 시간을 재는 방식과 10초 감각 테스트의 오차 기준, 리듬 박자 챌린지의 판정 창(±45ms·±100ms·±160ms)을 이용한 정확도 높이기 방법을 다룹니다.",
    category: "시간·리듬",
    readingMinutes: 6,
    publishedAt: SITE_UPDATED_AT,
    updatedAt: SITE_UPDATED_AT,
    games: ["ten-seconds", "rhythm-beat", "tap-speed"],
  },
  {
    slug: "mobile-vs-pc-fair-benchmark",
    path: "/guides/mobile-vs-pc-fair-benchmark",
    title: "모바일과 PC 기록을 공정하게 비교하는 방법",
    shortTitle: "모바일 vs PC 공정 비교",
    description:
      "화면 주사율, 터치 지연, 키보드 입력, 오디오 출력 지연이 게임 기록에 어떤 차이를 만드는지 살펴보고, 기기가 달라도 공정하게 기록을 비교하는 조건을 정리했습니다.",
    category: "측정 가이드",
    readingMinutes: 6,
    publishedAt: SITE_UPDATED_AT,
    updatedAt: SITE_UPDATED_AT,
    games: ["reaction", "number-touch", "tap-speed", "rhythm-beat", "math-rush", "color-spot"],
  },
];

export function getGuide(slug: string): GuideMeta | undefined {
  return GUIDES.find((guide) => guide.slug === slug);
}

/** 특정 게임과 관련된 가이드 목록 */
export function guidesForGame(slug: string): GuideMeta[] {
  return GUIDES.filter((guide) => guide.games.includes(slug));
}

export function absoluteUrl(path: string): string {
  return `${SITE_URL}${path}`;
}
