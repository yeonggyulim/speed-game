export const GAME_DURATION_SECONDS = 20;
export const COUNTDOWN_SECONDS = 3;
export const MAX_RECORDS = 10;
/** 방향을 틀리게 누르면 깎이는 시간(초) */
export const WRONG_PENALTY_SECONDS = 1.0;
/** 화살표 1개를 맞혔을 때 기본 점수 */
export const BASE_POINTS = 100;
/** 얼마나 빨리 눌렀는지에 따라 더해지는 최대 점수 */
export const MAX_SPEED_BONUS = 100;

const STORAGE_KEY = "arrowRushRecords";

export type Direction = "up" | "down" | "left" | "right";
export type PromptKind = "normal" | "reverse";

export interface Prompt {
  id: number;
  /** 화면에 보이는 화살표 방향 */
  direction: Direction;
  kind: PromptKind;
}

export const DIRECTIONS: readonly Direction[] = ["up", "left", "down", "right"];

export const DIRECTION_CONFIG: Record<
  Direction,
  { label: string; arrow: string; keyHint: string }
> = {
  up: { label: "위", arrow: "↑", keyHint: "↑ / W" },
  down: { label: "아래", arrow: "↓", keyHint: "↓ / S" },
  left: { label: "왼쪽", arrow: "←", keyHint: "← / A" },
  right: { label: "오른쪽", arrow: "→", keyHint: "→ / D" },
};

export function isDirection(value: string): value is Direction {
  return value === "up" || value === "down" || value === "left" || value === "right";
}

export function oppositeDirection(direction: Direction): Direction {
  switch (direction) {
    case "up":
      return "down";
    case "down":
      return "up";
    case "left":
      return "right";
    default:
      return "left";
  }
}

/** 실제로 눌러야 하는 방향 — 함정 화살표는 반대 방향을 눌러야 합니다. */
export function requiredDirection(prompt: Prompt): Direction {
  return prompt.kind === "reverse" ? oppositeDirection(prompt.direction) : prompt.direction;
}

/** 화살표가 화면에 머무는 시간(ms). 처리한 수가 늘수록 짧아집니다. */
export function getWindowMs(handled: number): number {
  return Math.max(850, 1600 - Math.max(0, handled) * 26);
}

/** 반대 방향 함정이 나올 확률 — 처음 5개는 연습 구간이라 함정이 없습니다. */
export function getReverseChance(handled: number): number {
  if (handled < 5) return 0;
  return Math.min(0.3, 0.12 + (handled - 5) * 0.015);
}

/** 콤보 배율 — 5콤보 1.15배, 10콤보 1.25배, 20콤보 1.4배 */
export function comboMultiplier(combo: number): number {
  if (combo >= 20) return 1.4;
  if (combo >= 10) return 1.25;
  if (combo >= 5) return 1.15;
  return 1.0;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * 맞힌 화살표 하나의 점수.
 * 기본 100점에 반응 속도 보너스(최대 100점)를 더한 뒤 콤보 배율을 곱합니다.
 */
export function scoreForAnswer(
  reactionMs: number,
  windowMs: number,
  combo: number,
): number {
  const speedRatio = clamp01(1 - reactionMs / Math.max(1, windowMs));
  const base = BASE_POINTS + Math.round(MAX_SPEED_BONUS * speedRatio);
  return Math.round(base * comboMultiplier(combo));
}

/** 다음에 보여 줄 화살표를 만듭니다. 직전과 같은 방향이 연속되지 않게 합니다. */
export function createNextPrompt(
  handled: number,
  previous: Prompt | null,
  nextId: number,
  random: () => number = Math.random,
): Prompt {
  const wantsReverse = random() < getReverseChance(handled);
  const kind: PromptKind = wantsReverse && previous?.kind !== "reverse" ? "reverse" : "normal";

  const pick = (list: readonly Direction[]) => list[Math.min(list.length - 1, Math.floor(random() * list.length))];
  let direction = pick(DIRECTIONS);
  if (previous && direction === previous.direction) {
    direction = pick(DIRECTIONS.filter((item) => item !== previous.direction));
  }

  return { id: nextId, direction, kind };
}

/** 맞힌 비율(%) — 틀린 입력과 놓친 화살표를 모두 분모에 넣습니다. */
export function accuracyRate(correct: number, wrong: number, missed: number): number {
  const total = correct + wrong + missed;
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

/** 평균 반응 시간(ms) */
export function averageReactionMs(reactions: readonly number[]): number {
  if (reactions.length === 0) return 0;
  return Math.round(reactions.reduce((sum, value) => sum + value, 0) / reactions.length);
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
    minScore: 8000,
    info: {
      grade: "S",
      message: "8000점 이상! 화살표가 뜨기도 전에 손이 먼저 움직였어요 ⚡",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minScore: 6200,
    info: {
      grade: "A",
      message: "6200점 이상! 함정 화살표에도 손이 흔들리지 않네요 🎯",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minScore: 4500,
    info: {
      grade: "B",
      message: "4500점 이상! 평균보다 빠르게 방향을 잡아냈어요 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minScore: 2800,
    info: {
      grade: "C",
      message: "2800점 이상! 요령을 잡았으니 콤보를 이어 가 보세요 💪",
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
      message: "빨간 화살표만 반대로! 나머지는 화살표 방향 그대로 누르면 됩니다 🌱",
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

export interface ArrowRushRecord {
  /** 총 점수 — 높을수록 좋습니다. */
  score: number;
  /** 맞힌 화살표 수 */
  correct: number;
  /** 방향을 틀리게 누른 횟수 */
  wrong: number;
  /** 시간 안에 누르지 못하고 지나간 화살표 수 */
  missed: number;
  /** 정확도(%) */
  accuracy: number;
  /** 평균 반응 시간(ms) */
  avgReactionMs: number;
  /** 최고 콤보 */
  maxCombo: number;
  date: string;
}

function isRecord(value: unknown): value is ArrowRushRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<ArrowRushRecord>;
  return (
    typeof record.score === "number" &&
    Number.isFinite(record.score) &&
    typeof record.correct === "number" &&
    Number.isFinite(record.correct) &&
    typeof record.wrong === "number" &&
    Number.isFinite(record.wrong) &&
    typeof record.missed === "number" &&
    Number.isFinite(record.missed) &&
    typeof record.accuracy === "number" &&
    Number.isFinite(record.accuracy) &&
    typeof record.avgReactionMs === "number" &&
    Number.isFinite(record.avgReactionMs) &&
    typeof record.maxCombo === "number" &&
    Number.isFinite(record.maxCombo) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): ArrowRushRecord[] {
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

export function saveRecord(record: ArrowRushRecord): {
  records: ArrowRushRecord[];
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
      // localStorage를 쓸 수 없으면 이번 기록만 화면에 보여 줍니다.
    }
  }
  return {
    records,
    isBest: bestBefore === null || record.score > bestBefore,
  };
}
