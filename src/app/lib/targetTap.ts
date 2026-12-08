export const GAME_SECONDS = 20;
export const COUNTDOWN_SECONDS = 3;
export const MAX_RECORDS = 10;
const STORAGE_KEY = "targetTapRecords";

/** 기본 점수 (타겟 1개 명중) */
export const BASE_POINTS = 100;
/** 이보다 빠르면 속도 보너스 만점 */
export const FAST_REACTION_MS = 120;
/** 이보다 느리면 속도 보너스 0점 */
export const SLOW_REACTION_MS = 700;

export interface TargetPosition {
  /** 필드 안에서의 가로 위치 (%) */
  x: number;
  /** 필드 안에서의 세로 위치 (%) */
  y: number;
}

/** 타겟이 필드 가장자리에 붙지 않도록 남기는 여백 (%) */
const MIN_X = 8;
const MAX_X = 92;
const MIN_Y = 12;
const MAX_Y = 88;

/** 이전 타겟과 충분히 떨어지게 두어 같은 자리 연타를 막습니다. (|dx| + |dy|, %) */
const MIN_DISTANCE = 32;
const PLACE_TRIES = 14;

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

/** 필드 안에 다음 타겟을 놓습니다. 이전 타겟 근처에는 되도록 놓지 않습니다. */
export function makeTargetPosition(previous: TargetPosition | null): TargetPosition {
  let candidate: TargetPosition = { x: randomBetween(MIN_X, MAX_X), y: randomBetween(MIN_Y, MAX_Y) };
  if (!previous) return candidate;

  for (let attempt = 0; attempt < PLACE_TRIES; attempt += 1) {
    candidate = { x: randomBetween(MIN_X, MAX_X), y: randomBetween(MIN_Y, MAX_Y) };
    const distance = Math.abs(candidate.x - previous.x) + Math.abs(candidate.y - previous.y);
    if (distance >= MIN_DISTANCE) return candidate;
  }
  return candidate;
}

/** 명중 수가 늘어날수록 타겟이 조금씩 작아집니다. */
export function targetSizePx(hits: number): number {
  if (hits >= 24) return 40;
  if (hits >= 12) return 50;
  return 60;
}

/** 빠를수록 0~100점의 속도 보너스 */
export function speedBonus(reactionMs: number): number {
  if (!Number.isFinite(reactionMs)) return 0;
  if (reactionMs <= FAST_REACTION_MS) return 100;
  if (reactionMs >= SLOW_REACTION_MS) return 0;
  const ratio =
    (SLOW_REACTION_MS - reactionMs) / (SLOW_REACTION_MS - FAST_REACTION_MS);
  return Math.round(ratio * 100);
}

/** 콤보가 쌓일수록 점수 배율이 올라갑니다. */
export function comboMultiplier(combo: number): number {
  if (combo >= 10) return 1.5;
  if (combo >= 5) return 1.25;
  return 1;
}

/** 명중 1회 점수 = (기본 100 + 속도 보너스) × 콤보 배율 */
export function hitPoints(reactionMs: number, combo: number): number {
  return Math.round((BASE_POINTS + speedBonus(reactionMs)) * comboMultiplier(combo));
}

export function formatMs(ms: number): string {
  return `${Math.round(ms)}ms`;
}

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

/** 20초 동안 명중한 타겟 수 기준 등급표 — 많을수록 좋습니다. */
const GRADE_TABLE: { grade: Grade; minHits: number; info: GradeInfo }[] = [
  {
    grade: "S",
    minHits: 34,
    info: {
      grade: "S",
      message: "34개 이상? 눈과 손이 완전히 한 몸이에요 🎯",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minHits: 27,
    info: {
      grade: "A",
      message: "27개 이상이면 상위권 반응 속도예요 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minHits: 20,
    info: {
      grade: "B",
      message: "20개 이상, 평균보다 빠릅니다. 다음엔 A각 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minHits: 12,
    info: {
      grade: "C",
      message: "손이 익숙해지면 금방 늘어요. 한 판 더 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    minHits: 0,
    info: {
      grade: "D",
      message: "타겟이 나타나는 순간만 노려보세요 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(hits: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => hits >= row.minHits);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export interface TargetTapRecord {
  /** 최종 점수 — 높을수록 좋습니다. */
  score: number;
  /** 명중한 타겟 수 */
  hits: number;
  /** 빈 곳을 누른 횟수 */
  misses: number;
  /** 최대 콤보 */
  maxCombo: number;
  /** 평균 반응 속도 (ms), 명중이 없으면 0 */
  avgMs: number;
  date: string;
}

function isRecord(value: unknown): value is TargetTapRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<TargetTapRecord>;
  return (
    typeof record.score === "number" &&
    Number.isFinite(record.score) &&
    typeof record.hits === "number" &&
    Number.isFinite(record.hits) &&
    typeof record.misses === "number" &&
    Number.isFinite(record.misses) &&
    typeof record.maxCombo === "number" &&
    Number.isFinite(record.maxCombo) &&
    typeof record.avgMs === "number" &&
    Number.isFinite(record.avgMs) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): TargetTapRecord[] {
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

export function saveRecord(record: TargetTapRecord): {
  records: TargetTapRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore =
    previous.length > 0 ? Math.max(...previous.map((item) => item.score)) : null;
  const records = [record, ...previous].slice(0, MAX_RECORDS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // 저장 공간이 없거나 시크릿 모드면 기록 저장만 건너뜁니다.
    }
  }
  return { records, isBest: bestBefore === null || record.score > bestBefore };
}
