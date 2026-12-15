export const GAME_DURATION_SECONDS = 20;
export const COUNTDOWN_SECONDS = 3;
export const MAX_RECORDS = 10;
/** 틀린 보기를 고르면 깎이는 시간(초) */
export const WRONG_PENALTY_SECONDS = 1.5;
/** 문제 하나를 맞혔을 때 기본 점수 */
export const BASE_POINTS = 100;
/** 얼마나 빨리 풀었는지에 따라 더해지는 최대 점수 */
export const MAX_SPEED_BONUS = 100;
/** 보기 개수 */
export const OPTION_COUNT = 4;
/** 이 시간 안에 풀면 속도 보너스를 최대로 받습니다(ms) */
export const SPEED_BONUS_WINDOW_MS = 4000;

const STORAGE_KEY = "mathRushRecords";

export type Operator = "+" | "-" | "×" | "÷";

export interface Problem {
  id: number;
  left: number;
  right: number;
  operator: Operator;
  answer: number;
  /** 섞인 보기 4개 — 정답이 반드시 포함됩니다. */
  options: number[];
}

export const OPERATOR_LABEL: Record<Operator, string> = {
  "+": "더하기",
  "-": "빼기",
  "×": "곱하기",
  "÷": "나누기",
};

interface LevelRule {
  level: number;
  title: string;
  hint: string;
}

/** 푼 문제 수에 따라 오르는 난이도 단계 */
const LEVEL_TABLE: LevelRule[] = [
  { level: 0, title: "1단계 · 더하기와 빼기", hint: "두 자리 덧셈·뺄셈" },
  { level: 1, title: "2단계 · 구구단 곱셈", hint: "한 자리 곱셈과 큰 덧셈·뺄셈" },
  { level: 2, title: "3단계 · 두 자리 곱셈", hint: "두 자리 × 한 자리, 나눗셈" },
  { level: 3, title: "4단계 · 나눗셈과 혼합", hint: "나눗셈과 세 자리 계산" },
];

/** 푼 문제 수로 난이도 단계를 정합니다. */
export function getLevel(solved: number): number {
  if (solved < 4) return 0;
  if (solved < 9) return 1;
  if (solved < 15) return 2;
  return 3;
}

export function getLevelRule(solved: number): LevelRule {
  const level = getLevel(solved);
  return LEVEL_TABLE[Math.min(LEVEL_TABLE.length - 1, level)];
}

function randInt(min: number, max: number, random: () => number): number {
  if (max <= min) return min;
  return min + Math.floor(random() * (max - min + 1));
}

function pick<T>(list: readonly T[], random: () => number): T {
  return list[Math.min(list.length - 1, Math.floor(random() * list.length))];
}

function shuffle<T>(list: readonly T[], random: () => number): T[] {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const target = Math.floor(random() * (index + 1));
    [copy[index], copy[target]] = [copy[target], copy[index]];
  }
  return copy;
}

/** 정답 근처의 그럴듯한 오답 3개를 만들어 정답과 섞습니다. */
function buildOptions(answer: number, random: () => number): number[] {
  const offsets = [1, 2, 3, 4, 5, 6, 9, 10, 11, 12, 20, 21];
  const candidates: number[] = [];
  for (const offset of offsets) {
    candidates.push(answer + offset);
    candidates.push(answer - offset);
  }
  if (answer >= 100) {
    candidates.push(answer - 100, answer + 100);
  }
  if (answer >= 10) {
    candidates.push(answer + 10, answer - 10);
  }

  const chosen = new Set<number>();
  for (const candidate of shuffle(candidates, random)) {
    if (chosen.size >= OPTION_COUNT - 1) break;
    if (candidate < 0 || candidate === answer) continue;
    chosen.add(candidate);
  }
  // 후보가 모자라는 경우는 사실상 없지만, 안전하게 채웁니다.
  let extra = answer + OPTION_COUNT;
  while (chosen.size < OPTION_COUNT - 1) {
    if (extra !== answer && !chosen.has(extra)) chosen.add(extra);
    extra += 1;
  }

  return shuffle([answer, ...Array.from(chosen)], random);
}

interface RawProblem {
  left: number;
  right: number;
  operator: Operator;
}

function createRawProblem(level: number, random: () => number): RawProblem {
  const roll = random();

  if (level === 0) {
    if (roll < 0.55) {
      return { left: randInt(12, 49, random), right: randInt(11, 39, random), operator: "+" };
    }
    const left = randInt(25, 79, random);
    return { left, right: randInt(11, left - 5, random), operator: "-" };
  }

  if (level === 1) {
    if (roll < 0.35) {
      return { left: randInt(2, 9, random), right: randInt(2, 9, random), operator: "×" };
    }
    if (roll < 0.65) {
      return { left: randInt(24, 79, random), right: randInt(13, 48, random), operator: "+" };
    }
    const left = randInt(53, 120, random);
    return { left, right: randInt(13, 48, random), operator: "-" };
  }

  if (level === 2) {
    if (roll < 0.3) {
      return { left: randInt(12, 29, random), right: randInt(3, 9, random), operator: "×" };
    }
    if (roll < 0.55) {
      const divisor = randInt(3, 9, random);
      const quotient = randInt(3, 12, random);
      return { left: divisor * quotient, right: divisor, operator: "÷" };
    }
    if (roll < 0.8) {
      return { left: randInt(128, 489, random), right: randInt(45, 179, random), operator: "+" };
    }
    const left = randInt(210, 589, random);
    return { left, right: randInt(45, 179, random), operator: "-" };
  }

  if (roll < 0.25) {
    return { left: randInt(13, 39, random), right: randInt(4, 9, random), operator: "×" };
  }
  if (roll < 0.55) {
    const divisor = randInt(4, 12, random);
    const quotient = randInt(4, 19, random);
    return { left: divisor * quotient, right: divisor, operator: "÷" };
  }
  if (roll < 0.8) {
    return { left: randInt(246, 789, random), right: randInt(128, 379, random), operator: "+" };
  }
  const left = randInt(420, 899, random);
  return { left, right: randInt(128, 379, random), operator: "-" };
}

function solve({ left, right, operator }: RawProblem): number {
  switch (operator) {
    case "+":
      return left + right;
    case "-":
      return left - right;
    case "×":
      return left * right;
    default:
      return Math.round(left / right);
  }
}

/** 다음 문제를 만듭니다. 보기는 정답 근처의 오답 3개와 섞여 있습니다. */
export function createProblem(
  solved: number,
  nextId: number,
  random: () => number = Math.random,
): Problem {
  const raw = createRawProblem(getLevel(solved), random);
  const answer = solve(raw);
  return {
    id: nextId,
    left: raw.left,
    right: raw.right,
    operator: raw.operator,
    answer,
    options: buildOptions(answer, random),
  };
}

/** 콤보 배율 — 3콤보 1.1배, 6콤보 1.2배, 10콤보 1.3배 */
export function comboMultiplier(combo: number): number {
  if (combo >= 10) return 1.3;
  if (combo >= 6) return 1.2;
  if (combo >= 3) return 1.1;
  return 1.0;
}

function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

/**
 * 맞힌 문제 하나의 점수.
 * 기본 100점에 푼 시간 보너스(최대 100점)를 더한 뒤 콤보 배율을 곱합니다.
 * 보너스는 4초까지 서서히 줄어듭니다.
 */
export function scoreForAnswer(solveMs: number, combo: number): number {
  const speedRatio = clamp01(1 - solveMs / SPEED_BONUS_WINDOW_MS);
  const base = BASE_POINTS + Math.round(MAX_SPEED_BONUS * speedRatio);
  return Math.round(base * comboMultiplier(combo));
}

/** 맞힌 비율(%) — 틀린 답도 분모에 넣습니다. */
export function accuracyRate(correct: number, wrong: number): number {
  const total = correct + wrong;
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

/** 문제 하나를 푸는 데 걸린 평균 시간(ms) */
export function averageSolveMs(times: readonly number[]): number {
  if (times.length === 0) return 0;
  return Math.round(times.reduce((sum, value) => sum + value, 0) / times.length);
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
    minScore: 2700,
    info: {
      grade: "S",
      message: "2700점 이상! 암산이 손끝에 붙어 있네요 🧠",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minScore: 1900,
    info: {
      grade: "A",
      message: "1900점 이상! 계산이 막힘없이 흘러갔어요 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minScore: 1300,
    info: {
      grade: "B",
      message: "1300점 이상! 평균보다 한 수 앞서는 암산 솜씨 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minScore: 700,
    info: {
      grade: "C",
      message: "700점 이상! 요령을 붙였으니 콤보를 이어 가 보세요 💪",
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
      message: "보기 네 개 중 하나는 반드시 정답! 1단계부터 천천히 가 보세요 🌱",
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

export interface MathRushRecord {
  /** 총 점수 — 높을수록 좋습니다. */
  score: number;
  /** 맞힌 문제 수 */
  correct: number;
  /** 틀린 횟수 */
  wrong: number;
  /** 정확도(%) */
  accuracy: number;
  /** 문제 하나를 푸는 데 걸린 평균 시간(ms) */
  avgSolveMs: number;
  /** 최고 콤보 */
  maxCombo: number;
  /** 마지막으로 도달한 난이도 단계(1~4) */
  maxLevel: number;
  date: string;
}

function isRecord(value: unknown): value is MathRushRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<MathRushRecord>;
  return (
    typeof record.score === "number" &&
    Number.isFinite(record.score) &&
    typeof record.correct === "number" &&
    Number.isFinite(record.correct) &&
    typeof record.wrong === "number" &&
    Number.isFinite(record.wrong) &&
    typeof record.accuracy === "number" &&
    Number.isFinite(record.accuracy) &&
    typeof record.avgSolveMs === "number" &&
    Number.isFinite(record.avgSolveMs) &&
    typeof record.maxCombo === "number" &&
    Number.isFinite(record.maxCombo) &&
    typeof record.maxLevel === "number" &&
    Number.isFinite(record.maxLevel) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): MathRushRecord[] {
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

export function saveRecord(record: MathRushRecord): {
  records: MathRushRecord[];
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
