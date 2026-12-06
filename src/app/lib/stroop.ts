export const ROUNDS = 20;
export const ERROR_PENALTY_MS = 1000;
export const MAX_RECORDS = 10;
const STORAGE_KEY = "stroopRecords";

export type ColorKey = "red" | "blue" | "green" | "yellow";

export interface ColorOption {
  key: ColorKey;
  label: string;
  /** 글자 색으로 쓸 때의 클래스 */
  textClass: string;
  /** 선택 버튼 테두리 클래스 */
  borderClass: string;
  /** 선택 버튼 배경 클래스 */
  bgClass: string;
  /** 선택 버튼 안의 색 점 클래스 */
  dotClass: string;
}

export const COLORS: ColorOption[] = [
  {
    key: "red",
    label: "빨강",
    textClass: "text-red-500",
    borderClass: "border-red-500",
    bgClass: "bg-red-500/10 hover:bg-red-500/20",
    dotClass: "bg-red-500",
  },
  {
    key: "blue",
    label: "파랑",
    textClass: "text-blue-500",
    borderClass: "border-blue-500",
    bgClass: "bg-blue-500/10 hover:bg-blue-500/20",
    dotClass: "bg-blue-500",
  },
  {
    key: "green",
    label: "초록",
    textClass: "text-green-500",
    borderClass: "border-green-500",
    bgClass: "bg-green-500/10 hover:bg-green-500/20",
    dotClass: "bg-green-500",
  },
  {
    key: "yellow",
    label: "노랑",
    textClass: "text-yellow-400",
    borderClass: "border-yellow-400",
    bgClass: "bg-yellow-400/10 hover:bg-yellow-400/20",
    dotClass: "bg-yellow-400",
  },
];

export function colorByKey(key: ColorKey): ColorOption {
  return COLORS.find((color) => color.key === key) ?? COLORS[0];
}

export interface StroopPrompt {
  /** 화면에 보이는 글자(단어)의 이름 */
  wordKey: ColorKey;
  /** 글자가 실제로 칠해진 색 — 정답 */
  inkKey: ColorKey;
}

export function makePrompt(previous?: StroopPrompt | null): StroopPrompt {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const inkKey = COLORS[Math.floor(Math.random() * COLORS.length)].key;
    // 30%는 글자 뜻과 색이 같은 일치 문제, 나머지는 다른 색으로 칠한 불일치 문제
    const congruent = Math.random() < 0.3;
    const wordKey = congruent
      ? inkKey
      : COLORS.filter((color) => color.key !== inkKey)[
          Math.floor(Math.random() * (COLORS.length - 1))
        ].key;

    if (!previous || previous.inkKey !== inkKey || previous.wordKey !== wordKey) {
      return { wordKey, inkKey };
    }
  }
  const fallbackInk = COLORS[0].key;
  return { wordKey: fallbackInk, inkKey: fallbackInk };
}

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

/** 20문제 총 소요 시간(ms, 오답 패널티 포함) 기준 등급표 — 낮을수록 좋습니다. */
const GRADE_TABLE: { grade: Grade; limitMs: number; info: GradeInfo }[] = [
  {
    grade: "S",
    limitMs: 16000,
    info: {
      grade: "S",
      message: "뇌가 글자를 읽지 않고 색을 봤어요. 스트룹 마스터 🏆",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    limitMs: 19000,
    info: {
      grade: "A",
      message: "색과 글자를 자유자재로 분리하는 중 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    limitMs: 23000,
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
    limitMs: 28000,
    info: {
      grade: "C",
      message: "조금만 더 집중하면 금방 빨라져요 💪",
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
      message: "천천히 해도 괜찮아요. 글자 대신 색만 보는 연습부터 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(totalMs: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => totalMs <= row.limitMs);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export function formatSeconds(ms: number): string {
  return (ms / 1000).toFixed(2);
}

/**
 * 오답 패널티를 뺀 실제 반응 시간의 라운드당 평균(ms).
 */
export function averageReactionMs(totalMs: number, wrong: number, rounds: number = ROUNDS): number {
  const pureMs = Math.max(totalMs - wrong * ERROR_PENALTY_MS, 0);
  return pureMs / Math.max(rounds, 1);
}

export interface StroopRecord {
  /** 20문제 총 소요 시간(ms, 오답 패널티 포함) — 낮을수록 좋습니다. */
  totalMs: number;
  correct: number;
  wrong: number;
  date: string;
}

function isRecord(value: unknown): value is StroopRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<StroopRecord>;
  return (
    typeof record.totalMs === "number" &&
    Number.isFinite(record.totalMs) &&
    typeof record.correct === "number" &&
    Number.isFinite(record.correct) &&
    typeof record.wrong === "number" &&
    Number.isFinite(record.wrong) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): StroopRecord[] {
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

export function saveRecord(record: StroopRecord): {
  records: StroopRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore = previous.length > 0 ? Math.min(...previous.map((item) => item.totalMs)) : null;
  const records = [record, ...previous].slice(0, MAX_RECORDS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // 저장 공간이 없거나 시크릿 모드면 기록 저장만 건너뜁니다.
    }
  }
  return { records, isBest: bestBefore === null || record.totalMs < bestBefore };
}
