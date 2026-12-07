export const START_DIGITS = 3;
export const MAX_SHOW_MS = 1800;
export const MIN_SHOW_MS = 1200;
export const SHOW_STEP_MS = 100;
export const MAX_RECORDS = 10;
const STORAGE_KEY = "numberMemoryRecords";

/** 자릿수가 늘어날수록 보여 주는 시간이 0.1초씩 짧아집니다. (3자리 1.8초 ~ 9자리 1.2초) */
export function showDurationMs(digits: number): number {
  const reduced = MAX_SHOW_MS - (digits - START_DIGITS) * SHOW_STEP_MS;
  return Math.max(reduced, MIN_SHOW_MS);
}

/** 첫 자리는 0이 아닌 숫자로 시작하고, 같은 숫자가 계속 이어지지는 않게 만듭니다. */
export function makeDigits(length: number): string {
  const digits: number[] = [];
  for (let index = 0; index < length; index += 1) {
    let next = Math.floor(Math.random() * 10);
    if (index === 0 && next === 0) next = 1 + Math.floor(Math.random() * 9);
    if (index > 0 && next === digits[index - 1] && Math.random() < 0.7) {
      next = (next + 1 + Math.floor(Math.random() * 9)) % 10;
    }
    digits.push(next);
  }
  return digits.join("");
}

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

/** 한 번에 성공한 최고 자릿수 기준 등급표 — 높을수록 좋습니다. */
const GRADE_TABLE: { grade: Grade; minDigits: number; info: GradeInfo }[] = [
  {
    grade: "S",
    minDigits: 10,
    info: {
      grade: "S",
      message: "10자리 이상을 한눈에? 작업 기억력이 괴물급이에요 🏆",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minDigits: 8,
    info: {
      grade: "A",
      message: "8자리 이상이면 상위권이에요. 머릿속 저장 공간이 넓네요 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minDigits: 6,
    info: {
      grade: "B",
      message: "평균(7자리) 근처예요. 7의 벽만 넘으면 A각 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minDigits: 4,
    info: {
      grade: "C",
      message: "조금만 더 집중하면 5~6자리는 금방 늘어요 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    minDigits: 0,
    info: {
      grade: "D",
      message: "3자리부터 차근차근. 한 판 더 하면 감이 잡혀요 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(bestDigits: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => bestDigits >= row.minDigits);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export function formatDigits(digits: number): string {
  return `${digits}자리`;
}

export interface NumberMemoryRecord {
  /** 한 번에 성공한 최고 자릿수 — 높을수록 좋습니다. (0이면 첫 단계 실패) */
  bestDigits: number;
  /** 마지막으로 도전했다가 실패한 자릿수 */
  attemptedDigits: number;
  /** 성공한 라운드 수 */
  rounds: number;
  date: string;
}

function isRecord(value: unknown): value is NumberMemoryRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<NumberMemoryRecord>;
  return (
    typeof record.bestDigits === "number" &&
    Number.isFinite(record.bestDigits) &&
    typeof record.attemptedDigits === "number" &&
    Number.isFinite(record.attemptedDigits) &&
    typeof record.rounds === "number" &&
    Number.isFinite(record.rounds) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): NumberMemoryRecord[] {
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

export function saveRecord(record: NumberMemoryRecord): {
  records: NumberMemoryRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore =
    previous.length > 0 ? Math.max(...previous.map((item) => item.bestDigits)) : null;
  const records = [record, ...previous].slice(0, MAX_RECORDS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // 저장 공간이 없거나 시크릿 모드면 기록 저장만 건너뜁니다.
    }
  }
  return { records, isBest: bestBefore === null || record.bestDigits > bestBefore };
}
