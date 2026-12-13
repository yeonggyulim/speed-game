export const GAME_DURATION_SECONDS = 20;
export const COUNTDOWN_SECONDS = 3;
export const HOLE_COUNT = 9;
/** 한 번에 화면에 올라와 있을 수 있는 두더지 수 */
export const MAX_CONCURRENT_MOLES = 2;
/** 빈 구멍을 눌렀을 때 깎이는 시간(초) */
export const EMPTY_TAP_PENALTY_SECONDS = 0.8;
export const MAX_RECORDS = 10;

const STORAGE_KEY = "moleRushRecords";

/** 잡은 마리 수가 늘수록 두더지가 나오는 간격이 짧아집니다. */
export function getSpawnIntervalMs(caught: number): number {
  return Math.max(340, 620 - Math.max(0, caught) * 8);
}

/** 잡은 마리 수가 늘수록 두더지가 머무는 시간이 짧아집니다. */
export function getMoleUpMs(caught: number): number {
  return Math.max(560, 980 - Math.max(0, caught) * 10);
}

/**
 * 비어 있는 구멍 목록에서 다음 두더지가 올라올 구멍을 고릅니다.
 * 빈 구멍이 없으면 -1을 돌려줍니다.
 */
export function pickEmptyHole(
  holes: readonly (number | null)[],
  random: () => number = Math.random,
): number {
  const empty: number[] = [];
  holes.forEach((moleId, index) => {
    if (moleId === null) empty.push(index);
  });
  if (empty.length === 0) return -1;
  const pick = Math.min(empty.length - 1, Math.floor(random() * empty.length));
  return empty[pick];
}

/** 두더지가 나타난 뒤 잡히기까지 걸린 시간들의 평균(ms) */
export function averageReactionMs(reactions: readonly number[]): number {
  if (reactions.length === 0) return 0;
  return Math.round(
    reactions.reduce((sum, value) => sum + value, 0) / reactions.length,
  );
}

/** 나타난 두더지 중 잡은 비율(%) — 빈 구멍 터치는 제외합니다. */
export function catchRate(caught: number, escaped: number): number {
  const appeared = caught + escaped;
  if (appeared <= 0) return 0;
  return Math.round((caught / appeared) * 100);
}

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

const GRADE_TABLE: { grade: Grade; minCaught: number; info: GradeInfo }[] = [
  {
    grade: "S",
    minCaught: 30,
    info: {
      grade: "S",
      message: "30마리 이상! 두더지가 고개를 내미는 순간을 놓치지 않는 반사신경이에요 🐹",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minCaught: 24,
    info: {
      grade: "A",
      message: "24마리 이상! 눈과 손이 따로 노는 속도예요 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minCaught: 18,
    info: {
      grade: "B",
      message: "18마리 이상! 평균보다 빠르게 두더지를 잡아냈어요 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minCaught: 10,
    info: {
      grade: "C",
      message: "10마리 이상! 요령을 잡았으니 한 판 더 도전해 보세요 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    minCaught: 0,
    info: {
      grade: "D",
      message: "두더지가 올라온 구멍만 노리고, 빈 구멍은 참아 보세요 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(caught: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => caught >= row.minCaught);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

/** 다음 등급까지 몇 마리가 더 필요한지 */
export function nextGradeGoal(caught: number): { grade: Grade; gap: number } | null {
  const target = [...GRADE_TABLE]
    .sort((a, b) => a.minCaught - b.minCaught)
    .find((row) => row.minCaught > caught);
  if (!target) return null;
  return { grade: target.grade, gap: target.minCaught - caught };
}

export interface MoleRushRecord {
  /** 잡은 두더지 수 (높을수록 좋습니다) */
  caught: number;
  /** 놓친 두더지 수 */
  escaped: number;
  /** 빈 구멍을 누른 횟수 */
  emptyTaps: number;
  /** 나타난 두더지 중 잡은 비율 (%) */
  accuracy: number;
  /** 평균 반응 시간 (ms) */
  avgReactionMs: number;
  /** 최고 연속 잡기 */
  maxCombo: number;
  date: string;
}

function isRecord(value: unknown): value is MoleRushRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<MoleRushRecord>;
  return (
    typeof record.caught === "number" &&
    Number.isFinite(record.caught) &&
    typeof record.escaped === "number" &&
    Number.isFinite(record.escaped) &&
    typeof record.emptyTaps === "number" &&
    Number.isFinite(record.emptyTaps) &&
    typeof record.accuracy === "number" &&
    Number.isFinite(record.accuracy) &&
    typeof record.avgReactionMs === "number" &&
    Number.isFinite(record.avgReactionMs) &&
    typeof record.maxCombo === "number" &&
    Number.isFinite(record.maxCombo) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): MoleRushRecord[] {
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

export function saveRecord(record: MoleRushRecord): {
  records: MoleRushRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore =
    previous.length > 0
      ? Math.max(...previous.map((item) => item.caught))
      : null;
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
    isBest: bestBefore === null || record.caught > bestBefore,
  };
}
