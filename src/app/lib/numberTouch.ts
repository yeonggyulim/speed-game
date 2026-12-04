export const TOTAL_NUMBERS = 25;
export const MISS_PENALTY_MS = 500;
export const MAX_RECORDS = 10;
const STORAGE_KEY = "numberTouchRecords";

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

const GRADE_TABLE: { grade: Grade; limitMs: number; info: GradeInfo }[] = [
  {
    grade: "S",
    limitMs: 14000,
    info: {
      grade: "S",
      message: "인간 스캐너! 눈이 곧 손이네요 🏆",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    limitMs: 18000,
    info: {
      grade: "A",
      message: "엄청 빠릅니다. 손가락이 먼저 움직였죠 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    limitMs: 24000,
    info: {
      grade: "B",
      message: "평균 이상이에요. 한 판 더 하면 A각 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    limitMs: 32000,
    info: {
      grade: "C",
      message: "조금만 더 연습하면 금방 빨라져요 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    limitMs: Number.POSITIVE_INFINITY,
    info: {
      grade: "D",
      message: "천천히 해도 괜찮아요. 우선 순서를 익혀봐요 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(timeMs: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => timeMs <= row.limitMs);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export function formatSeconds(ms: number): string {
  return (ms / 1000).toFixed(2);
}

export function formatPenalty(penalty: number): string {
  return `+${formatSeconds(penalty * MISS_PENALTY_MS)}초`;
}

export function shuffleNumbers(): number[] {
  const numbers = Array.from({ length: TOTAL_NUMBERS }, (_, index) => index + 1);
  for (let i = numbers.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [numbers[i], numbers[j]] = [numbers[j], numbers[i]];
  }
  return numbers;
}

export interface NumberTouchRecord {
  timeMs: number;
  rawMs: number;
  penalty: number;
  date: string;
}

function isRecord(value: unknown): value is NumberTouchRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<NumberTouchRecord>;
  return (
    typeof record.timeMs === "number" &&
    Number.isFinite(record.timeMs) &&
    typeof record.rawMs === "number" &&
    Number.isFinite(record.rawMs) &&
    typeof record.penalty === "number" &&
    typeof record.date === "string"
  );
}

export function loadRecords(): NumberTouchRecord[] {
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

export function saveRecord(record: NumberTouchRecord): {
  records: NumberTouchRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore = previous.length > 0 ? Math.min(...previous.map((item) => item.timeMs)) : null;
  const records = [record, ...previous].slice(0, MAX_RECORDS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // 저장 공간이 없거나 시크릿 모드면 기록 저장만 건너뜁니다.
    }
  }
  return { records, isBest: bestBefore === null || record.timeMs < bestBefore };
}
