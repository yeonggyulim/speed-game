export const BEAT_MS = 550;
export const TOTAL_BEATS = 24;
export const COUNTDOWN_SECONDS = 3;
/** 마커가 화면 왼쪽 끝에서 판정선까지 이동하는 시간(ms) */
export const TRAVEL_MS = 900;
/** 판정선 위치 (필드 너비 기준 %) */
export const HIT_LINE_PERCENT = 80;
/** 첫 박자가 판정선에 닿기까지의 준비 시간(ms) */
export const LEAD_IN_MS = 1000;
export const MAX_RECORDS = 10;
const STORAGE_KEY = "rhythmBeatRecords";

/** 판정 허용 오차(ms) — 절댓값이 작을수록 정확합니다. */
export const PERFECT_MS = 45;
export const GREAT_MS = 100;
export const GOOD_MS = 160;

/** 판정별 점수 — 24박자 만점은 2400점입니다. */
export const PERFECT_SCORE = 100;
export const GREAT_SCORE = 80;
export const GOOD_SCORE = 50;
export const MAX_SCORE = TOTAL_BEATS * PERFECT_SCORE;

/** 등급 경계 — 총점, 높을수록 좋습니다. */
export const S_SCORE = 2200;
export const A_SCORE = 1900;
export const B_SCORE = 1550;
export const C_SCORE = 1150;

export type Grade = "S" | "A" | "B" | "C" | "D";
export type Judgement = "perfect" | "great" | "good" | "miss";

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
    minScore: S_SCORE,
    info: {
      grade: "S",
      message: "2200점 이상, 박자가 몸에 새겨진 리듬 천재예요 🎵",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minScore: A_SCORE,
    info: {
      grade: "A",
      message: "1900점 이상, 거의 모든 박자를 정확히 짚었어요 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minScore: B_SCORE,
    info: {
      grade: "B",
      message: "1550점 이상, 박자를 듣는 귀가 좋아요 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minScore: C_SCORE,
    info: {
      grade: "C",
      message: "1150점 이상, 조금만 더 박자에 붙여 보세요 💪",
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
      message: "소리를 켜고 클릭 소리에 맞춰 천천히 시작해 보세요 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export const JUDGEMENT_SCORE: Record<Judgement, number> = {
  perfect: PERFECT_SCORE,
  great: GREAT_SCORE,
  good: GOOD_SCORE,
  miss: 0,
};

export const JUDGEMENT_LABEL: Record<Judgement, string> = {
  perfect: "PERFECT!",
  great: "GREAT",
  good: "GOOD",
  miss: "MISS",
};

export const JUDGEMENT_TEXT_CLASS: Record<Judgement, string> = {
  perfect: "text-yellow-300",
  great: "text-sky-300",
  good: "text-green-400",
  miss: "text-red-400",
};

export function getGrade(score: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => score >= row.minScore);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export interface NextGradeGoal {
  grade: Grade;
  score: number;
  gap: number;
}

/** 지금보다 한 단계 위 등급과 남은 점수. 최고 등급이면 null */
export function nextGradeGoal(score: number): NextGradeGoal | null {
  const ladder = [C_SCORE, B_SCORE, A_SCORE, S_SCORE];
  const grades: Grade[] = ["C", "B", "A", "S"];
  for (let index = 0; index < ladder.length; index += 1) {
    if (score < ladder[index]) {
      return { grade: grades[index], score: ladder[index], gap: ladder[index] - score };
    }
  }
  return null;
}

/** 판정선과의 오차(ms)로 판정을 정합니다. 너무 크면 null(무시). */
export function judgeOffset(errorMs: number): { judgement: Judgement; score: number } | null {
  const abs = Math.abs(errorMs);
  if (!Number.isFinite(abs)) return null;
  if (abs <= PERFECT_MS) return { judgement: "perfect", score: PERFECT_SCORE };
  if (abs <= GREAT_MS) return { judgement: "great", score: GREAT_SCORE };
  if (abs <= GOOD_MS) return { judgement: "good", score: GOOD_SCORE };
  return null;
}

/** 만점 대비 정확도(%) */
export function accuracyPercent(score: number): number {
  if (!Number.isFinite(score) || score <= 0) return 0;
  return Math.round((score / MAX_SCORE) * 1000) / 10;
}

export function formatAvgError(ms: number): string {
  if (!Number.isFinite(ms) || ms <= 0) return "—";
  return `${Math.round(ms)}ms`;
}

export interface RhythmBeatRecord {
  /** 총점 — 높을수록 좋습니다. */
  score: number;
  perfect: number;
  great: number;
  good: number;
  miss: number;
  /** 가장 길게 이어진 GOOD 이상 콤보 */
  maxCombo: number;
  /** 명중한 박자의 평균 오차(ms, 낮을수록 정확) */
  avgError: number;
  date: string;
}

function isCount(value: unknown): value is number {
  return typeof value === "number" && Number.isFinite(value) && value >= 0;
}

function isRecord(value: unknown): value is RhythmBeatRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<RhythmBeatRecord>;
  return (
    isCount(record.score) &&
    isCount(record.perfect) &&
    isCount(record.great) &&
    isCount(record.good) &&
    isCount(record.miss) &&
    isCount(record.maxCombo) &&
    isCount(record.avgError) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): RhythmBeatRecord[] {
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

export function saveRecord(record: RhythmBeatRecord): {
  records: RhythmBeatRecord[];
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
