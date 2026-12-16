export const GAME_DURATION_SECONDS = 45;
export const COUNTDOWN_SECONDS = 3;
export const MAX_RECORDS = 10;
/** 한 줄에 놓이는 카드 수 (4×4 = 16장) */
export const GRID_COLS = 4;
export const GRID_ROWS = 4;
/** 카드 쌍 수 — 16장이면 8쌍 */
export const PAIR_COUNT = (GRID_COLS * GRID_ROWS) / 2;
export const CARD_COUNT = GRID_COLS * GRID_ROWS;
/** 한 쌍을 맞혔을 때 얻는 점수 */
export const MATCH_POINTS = 150;
/** 시간 보너스 — 남은 1초당 100점 (10ms당 1점) */
export const TIME_BONUS_PER_SECOND = 100;
/** 짝이 아닌 두 카드를 보여 주는 시간(ms) */
export const MISMATCH_PEEK_MS = 700;

const STORAGE_KEY = "cardMatchRecords";

export interface CardItem {
  emoji: string;
  name: string;
}

/** 카드 앞면에 쓰는 과일·채소 그림 16종 (잘 보이는 이모지만 사용) */
export const CARD_ITEMS: readonly CardItem[] = [
  { emoji: "🍎", name: "사과" },
  { emoji: "🍊", name: "귤" },
  { emoji: "🍋", name: "레몬" },
  { emoji: "🍌", name: "바나나" },
  { emoji: "🍉", name: "수박" },
  { emoji: "🍇", name: "포도" },
  { emoji: "🍓", name: "딸기" },
  { emoji: "🍒", name: "체리" },
  { emoji: "🍑", name: "복숭아" },
  { emoji: "🥝", name: "키위" },
  { emoji: "🍍", name: "파인애플" },
  { emoji: "🥥", name: "코코넛" },
  { emoji: "🥑", name: "아보카도" },
  { emoji: "🥕", name: "당근" },
  { emoji: "🌽", name: "옥수수" },
  { emoji: "🍄", name: "버섯" },
];

export interface Card {
  /** 덱 안에서 카드마다 다른 고유 번호 (0 ~ CARD_COUNT-1) */
  id: number;
  /** 같은 짝을 가리키는 번호 (0 ~ PAIR_COUNT-1) */
  pairId: number;
  emoji: string;
  name: string;
}

function shuffle<T>(list: readonly T[], random: () => number): T[] {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

function pick<T>(list: readonly T[], count: number, random: () => number): T[] {
  return shuffle(list, random).slice(0, count);
}

/**
 * 새 판의 카드 16장을 만듭니다.
 * 과일·채소 16종 중 8종을 골라 각 2장씩 만들고 섞습니다.
 */
export function createDeck(random: () => number = Math.random): Card[] {
  const chosen = pick(CARD_ITEMS, PAIR_COUNT, random);
  const cards: Omit<Card, "id">[] = [];
  chosen.forEach((item, pairId) => {
    cards.push({ pairId, emoji: item.emoji, name: item.name });
    cards.push({ pairId, emoji: item.emoji, name: item.name });
  });
  return shuffle(cards, random).map((card, id) => ({ ...card, id }));
}

/** 뒤집은 두 카드가 같은 짝인지 */
export function isMatch(first: Card, second: Card): boolean {
  return first.id !== second.id && first.pairId === second.pairId;
}

export interface ScoreBreakdown {
  /** 맞힌 쌍 × 150점 */
  matchScore: number;
  /** 45초 안에 다 맞혔을 때 남은 시간 보너스 (10ms당 1점) */
  timeBonus: number;
  total: number;
}

/**
 * 최종 점수.
 * - 맞힌 쌍 하나당 150점
 * - 제한 시간 안에 16장을 모두 맞히면 남은 시간 1초당 100점을 더합니다.
 * - 시간이 다 돼서 끝났다면 맞힌 쌍 점수만 들어갑니다.
 */
export function scoreBreakdown(
  matchedPairs: number,
  timeLeftMs: number,
  cleared: boolean,
): ScoreBreakdown {
  const safePairs = Math.max(0, Math.min(PAIR_COUNT, Math.floor(matchedPairs)));
  const matchScore = safePairs * MATCH_POINTS;
  const timeBonus = cleared
    ? Math.round(Math.max(0, timeLeftMs) / (1000 / TIME_BONUS_PER_SECOND))
    : 0;
  return { matchScore, timeBonus, total: matchScore + timeBonus };
}

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

const GRADE_TABLE: { grade: Grade; minScore: number; info: GradeInfo }[] = [
  {
    grade: "S",
    minScore: 4100,
    info: {
      grade: "S",
      message: "4100점 이상! 카드가 어디 있었는지 다 외우고 있네요 🧠",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minScore: 3400,
    info: {
      grade: "A",
      message: "3400점 이상! 20초 넘게 남기고 8쌍을 다 맞혔어요 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minScore: 2400,
    info: {
      grade: "B",
      message: "2400점 이상! 기억력이 꽤 좋은 편이에요 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minScore: 1200,
    info: {
      grade: "C",
      message: "1200점 이상! 제한 시간 안에 8쌍을 모두 맞혔어요 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    minScore: 0,
    info: {
      grade: "D",
      message: "45초 안에 8쌍을 다 맞히면 시간 보너스가 붙어요. 한 판 더! 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(score: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => score >= row.minScore);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

/** 다음 등급까지 몇 점이 더 필요한지 */
export function nextGradeGoal(score: number): { grade: Grade; gap: number } | null {
  const target = [...GRADE_TABLE]
    .sort((a, b) => a.minScore - b.minScore)
    .find((row) => row.minScore > score);
  if (!target) return null;
  return { grade: target.grade, gap: target.minScore - score };
}

export interface CardMatchRecord {
  /** 최종 점수 — 높을수록 좋습니다. */
  score: number;
  /** 맞힌 쌍 (0 ~ 8) */
  matchedPairs: number;
  /** 카드를 뒤집은 총 횟수 */
  flips: number;
  /** 짝이 아니어서 되돌린 횟수 */
  mistakes: number;
  /** 제한 시간 안에 8쌍을 모두 맞혔는지 */
  cleared: boolean;
  /** 다 맞히기까지 걸린 시간(ms). 클리어하지 못했으면 0 */
  clearMs: number;
  /** 최대 연속 매치 */
  maxCombo: number;
  date: string;
}

function isRecord(value: unknown): value is CardMatchRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<CardMatchRecord>;
  return (
    typeof record.score === "number" &&
    Number.isFinite(record.score) &&
    typeof record.matchedPairs === "number" &&
    Number.isFinite(record.matchedPairs) &&
    typeof record.flips === "number" &&
    Number.isFinite(record.flips) &&
    typeof record.mistakes === "number" &&
    Number.isFinite(record.mistakes) &&
    typeof record.cleared === "boolean" &&
    typeof record.clearMs === "number" &&
    Number.isFinite(record.clearMs) &&
    typeof record.maxCombo === "number" &&
    Number.isFinite(record.maxCombo) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): CardMatchRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isRecord).slice(0, MAX_RECORDS);
  } catch {
    return [];
  }
}

export function saveRecord(record: CardMatchRecord): {
  records: CardMatchRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore = previous.length > 0 ? Math.max(...previous.map((item) => item.score)) : null;
  const records = [record, ...previous].slice(0, MAX_RECORDS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // localStorage를 쓸 수 없으면 이번 기록만 화면에 보여 줍니다.
    }
  }
  return {
    records,
    isBest: bestBefore === null || record.score > bestBefore,
  };
}
