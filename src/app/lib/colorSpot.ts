export const GAME_DURATION_SECONDS = 20;
export const COUNTDOWN_SECONDS = 3;
export const MISS_PENALTY_SECONDS = 1.5;
export const MAX_RECORDS = 10;
const STORAGE_KEY = "colorSpotRecords";

export interface ColorStage {
  stage: number;
  gridSize: number;
  baseColor: string;
  oddColor: string;
  oddIndex: number;
  delta: number;
}

/** 단계에 따른 격자 크기 (1~3단계: 3×3, 4~8단계: 4×4, 9~14단계: 5×5, 15단계~: 6×6) */
export function getGridSize(stage: number): number {
  if (stage <= 3) return 3;
  if (stage <= 8) return 4;
  if (stage <= 14) return 5;
  return 6;
}

/** 단계가 오를수록 명도/색상 차이를 줄여 난이도를 높입니다. */
export function getColorDelta(stage: number): number {
  const raw = 22 * Math.pow(0.9, Math.max(0, stage - 1));
  return Math.max(4, Math.round(raw));
}

export function generateStage(stage: number): ColorStage {
  const gridSize = getGridSize(stage);
  const totalCells = gridSize * gridSize;
  const oddIndex = Math.floor(Math.random() * totalCells);

  const hue = Math.floor(Math.random() * 360);
  const sat = 50 + Math.floor(Math.random() * 32); // 50~81%
  const light = 38 + Math.floor(Math.random() * 24); // 38~61%
  const delta = getColorDelta(stage);

  // 어두운 배경에서 잘 보이도록 명도 방향을 결정합니다.
  const shiftUp = light < 50;
  const oddLight = shiftUp
    ? Math.min(88, light + delta)
    : Math.max(18, light - delta);

  // 고단계에서는 미세한 색상(Hue) 변화도 살짝 섞어 변화를 줍니다.
  const hueShift = stage >= 10 ? (Math.random() < 0.5 ? 4 : -4) : 0;
  const oddHue = (hue + hueShift + 360) % 360;

  return {
    stage,
    gridSize,
    baseColor: `hsl(${hue}, ${sat}%, ${light}%)`,
    oddColor: `hsl(${oddHue}, ${sat}%, ${oddLight}%)`,
    oddIndex,
    delta,
  };
}

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

const GRADE_TABLE: { grade: Grade; minCleared: number; info: GradeInfo }[] = [
  {
    grade: "S",
    minCleared: 22,
    info: {
      grade: "S",
      message: "22단계 이상! 미세한 1% 색감 차이까지 잡아내는 절대 색감이에요 🎨",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minCleared: 17,
    info: {
      grade: "A",
      message: "17단계 이상! 매의 눈으로 빠르게 다른 색을 찾아냈어요 🦅",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minCleared: 12,
    info: {
      grade: "B",
      message: "12단계 이상! 평균보다 뛰어나고 안정적인 색감이에요 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minCleared: 7,
    info: {
      grade: "C",
      message: "7단계 이상! 감을 잡았으니 한 번 더 도전해 보세요 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    minCleared: 0,
    info: {
      grade: "D",
      message: "화면 밝기를 조금 올리고 전체 격자를 한눈에 훑어보세요 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(cleared: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => cleared >= row.minCleared);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export interface ColorSpotRecord {
  /** 클리어한 단계 수 (높을수록 좋습니다) */
  cleared: number;
  /** 오답 터치 수 */
  misses: number;
  /** 정확도 (%) */
  accuracy: number;
  /** 평균 반응 시간 (ms) */
  avgReactionMs: number;
  date: string;
}

function isRecord(value: unknown): value is ColorSpotRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<ColorSpotRecord>;
  return (
    typeof record.cleared === "number" &&
    Number.isFinite(record.cleared) &&
    typeof record.misses === "number" &&
    Number.isFinite(record.misses) &&
    typeof record.accuracy === "number" &&
    Number.isFinite(record.accuracy) &&
    typeof record.avgReactionMs === "number" &&
    Number.isFinite(record.avgReactionMs) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): ColorSpotRecord[] {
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

export function saveRecord(record: ColorSpotRecord): {
  records: ColorSpotRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore =
    previous.length > 0
      ? Math.max(...previous.map((item) => item.cleared))
      : null;
  const records = [record, ...previous].slice(0, MAX_RECORDS);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // localStorage 불가 시 건너뜁니다
    }
  }
  return {
    records,
    isBest: bestBefore === null || record.cleared > bestBefore,
  };
}
