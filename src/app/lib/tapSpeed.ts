export const GAME_SECONDS = 10;
export const COUNTDOWN_SECONDS = 3;
export const MAX_RECORDS = 10;
const STORAGE_KEY = "tapSpeedRecords";

/** 등급 경계 — 10초 동안 누른 총 터치 수, 많을수록 좋습니다. */
export const S_TAPS = 80;
export const A_TAPS = 65;
export const B_TAPS = 50;
export const C_TAPS = 35;

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

const GRADE_TABLE: { grade: Grade; minTaps: number; info: GradeInfo }[] = [
  {
    grade: "S",
    minTaps: S_TAPS,
    info: {
      grade: "S",
      message: "80회 이상? 손가락에 모터가 달린 것 같아요 🔥",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minTaps: A_TAPS,
    info: {
      grade: "A",
      message: "65회 이상, 광클 상위권 손가락이에요 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minTaps: B_TAPS,
    info: {
      grade: "B",
      message: "50회 이상, 평균보다 빠르게 두드렸어요 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minTaps: C_TAPS,
    info: {
      grade: "C",
      message: "35회 이상, 손목을 풀면 금방 늘어요. 한 판 더 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    minTaps: 0,
    info: {
      grade: "D",
      message: "힘 빼고 손가락 끝으로 가볍게 두드려 보세요 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(taps: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => taps >= row.minTaps);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export interface NextGradeGoal {
  grade: Grade;
  taps: number;
  gap: number;
}

/** 지금보다 한 단계 위 등급과 남은 터치 수. 최고 등급이면 null */
export function nextGradeGoal(taps: number): NextGradeGoal | null {
  const ladder = [C_TAPS, B_TAPS, A_TAPS, S_TAPS];
  const grades: Grade[] = ["C", "B", "A", "S"];
  for (let index = 0; index < ladder.length; index += 1) {
    if (taps < ladder[index]) {
      return { grade: grades[index], taps: ladder[index], gap: ladder[index] - taps };
    }
  }
  return null;
}

/** 초당 터치 수 (소수 첫째 자리) */
export function toCps(taps: number, seconds: number = GAME_SECONDS): number {
  if (!Number.isFinite(taps) || !Number.isFinite(seconds) || seconds <= 0 || taps <= 0) return 0;
  return Math.round((taps / seconds) * 10) / 10;
}

export function formatCps(cps: number): string {
  if (!Number.isFinite(cps) || cps <= 0) return "0.0";
  return cps.toFixed(1);
}

/** 1초 창 안에서 가장 많이 누른 횟수 (터치 시각이 오름차순일 때) */
export function peakCps(timestamps: number[]): number {
  if (timestamps.length === 0) return 0;
  let best = 1;
  let start = 0;
  for (let end = 0; end < timestamps.length; end += 1) {
    while (timestamps[end] - timestamps[start] > 1000) start += 1;
    best = Math.max(best, end - start + 1);
  }
  return best;
}

export interface TapSpeedRecord {
  /** 10초 동안 누른 총 횟수 — 높을수록 좋습니다. */
  taps: number;
  /** 평균 초당 터치 수 */
  cps: number;
  /** 1초 동안 가장 많이 누른 횟수 */
  peakCps: number;
  date: string;
}

function isRecord(value: unknown): value is TapSpeedRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<TapSpeedRecord>;
  return (
    typeof record.taps === "number" &&
    Number.isFinite(record.taps) &&
    record.taps >= 0 &&
    typeof record.cps === "number" &&
    Number.isFinite(record.cps) &&
    typeof record.peakCps === "number" &&
    Number.isFinite(record.peakCps) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): TapSpeedRecord[] {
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

export function saveRecord(record: TapSpeedRecord): {
  records: TapSpeedRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore =
    previous.length > 0 ? Math.max(...previous.map((item) => item.taps)) : null;
  const records = [record, ...previous].slice(0, MAX_RECORDS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // 저장 공간이 없거나 시크릿 모드면 기록 저장만 건너뜁니다.
    }
  }
  return { records, isBest: bestBefore === null || record.taps > bestBefore };
}
