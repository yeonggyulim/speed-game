export const TARGET_MS = 10000;
export const ROUNDS = 3;
export const MAX_RECORDS = 10;
const STORAGE_KEY = "tenSecondsRecords";

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

/** 평균 오차(ms) 기준 등급표 — 낮을수록 좋습니다. */
const GRADE_TABLE: { grade: Grade; limitAvgMs: number; info: GradeInfo }[] = [
  {
    grade: "S",
    limitAvgMs: 120,
    info: {
      grade: "S",
      message: "원시인의 시간 감각! 0.1초 단위로 느끼네요 🏆",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    limitAvgMs: 350,
    info: {
      grade: "A",
      message: "거의 시계 수준이에요. 감각이 정확합니다 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    limitAvgMs: 700,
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
    limitAvgMs: 1200,
    info: {
      grade: "C",
      message: "조금만 더 집중하면 금방 정확해져요 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    limitAvgMs: Number.POSITIVE_INFINITY,
    info: {
      grade: "D",
      message: "천천히 해도 괜찮아요. 속으로 세는 연습부터 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(totalErrorMs: number, rounds: number = ROUNDS): GradeInfo {
  const averageMs = totalErrorMs / Math.max(rounds, 1);
  const found = GRADE_TABLE.find((row) => averageMs <= row.limitAvgMs);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export function formatTotal(ms: number): string {
  return (ms / 1000).toFixed(2);
}

/** 오차를 부호가 보이는 초 단위 문자열로 바꿉니다. (+0.24 / -0.13) */
export function formatDelta(ms: number): string {
  const sign = ms > 0 ? "+" : ms < 0 ? "-" : "±";
  return `${sign}${(Math.abs(ms) / 1000).toFixed(2)}`;
}

/** 오차의 방향을 우리말로 알려줍니다. */
export function deltaLabel(ms: number): string {
  if (ms > 0) return "늦게";
  if (ms < 0) return "빠르게";
  return "정확";
}

export interface TenSecondsRecord {
  /** 세 번의 오차 절댓값 합(ms) — 낮을수록 좋습니다. */
  totalErrorMs: number;
  /** 회차별 오차(ms) — 양수는 늦게, 음수는 빠르게 멈춘 것입니다. */
  errors: number[];
  date: string;
}

function isRecord(value: unknown): value is TenSecondsRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<TenSecondsRecord>;
  return (
    typeof record.totalErrorMs === "number" &&
    Number.isFinite(record.totalErrorMs) &&
    Array.isArray(record.errors) &&
    record.errors.every((error) => typeof error === "number" && Number.isFinite(error)) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): TenSecondsRecord[] {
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

export function saveRecord(record: TenSecondsRecord): {
  records: TenSecondsRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore =
    previous.length > 0 ? Math.min(...previous.map((item) => item.totalErrorMs)) : null;
  const records = [record, ...previous].slice(0, MAX_RECORDS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // 저장 공간이 없거나 시크릿 모드면 기록 저장만 건너뜁니다.
    }
  }
  return { records, isBest: bestBefore === null || record.totalErrorMs < bestBefore };
}
