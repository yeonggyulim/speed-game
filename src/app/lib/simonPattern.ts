export const PAD_COUNT = 4;
/** 첫 판에서 보여 주는 순서 길이 */
export const START_SEQUENCE_LENGTH = 3;
export const COUNTDOWN_SECONDS = 3;
export const MAX_RECORDS = 10;
/** 마지막 순서 길이 — 15개까지 완성하면 완주 */
export const MAX_SEQUENCE_LENGTH = 15;

const STORAGE_KEY = "simonPatternRecords";

export interface PadInfo {
  id: number;
  name: string;
  /** 패드를 누를 때 나는 소리(Hz) */
  freq: number;
  /** PC 키보드 안내 (숫자키와 Q·W·A·S 모두 지원) */
  keyLabel: string;
}

/** 2×2 배치 순서: 왼쪽 위 → 오른쪽 위 → 왼쪽 아래 → 오른쪽 아래 */
export const PADS: readonly PadInfo[] = [
  { id: 0, name: "초록", freq: 329.63, keyLabel: "1·Q" },
  { id: 1, name: "빨강", freq: 392.0, keyLabel: "2·W" },
  { id: 2, name: "노랑", freq: 523.25, keyLabel: "3·A" },
  { id: 3, name: "파랑", freq: 659.25, keyLabel: "4·S" },
];

export function padName(id: number): string {
  return PADS.find((pad) => pad.id === id)?.name ?? "";
}

export interface ShowTiming {
  /** 패드 하나가 켜져 있는 시간(ms) */
  onMs: number;
  /** 다음 패드가 켜지기 전 꺼진 시간(ms) */
  gapMs: number;
}

/**
 * 순서를 보여 주는 속도.
 * 순서가 길어질수록 켜짐·꺼짐 시간이 짧아집니다.
 */
export function getShowTiming(length: number): ShowTiming {
  const step = Math.max(0, length - START_SEQUENCE_LENGTH);
  return {
    onMs: Math.max(220, 500 - step * 24),
    gapMs: Math.max(90, 200 - step * 10),
  };
}

/**
 * 따라 누를 수 있는 제한 시간(ms).
 * 순서 길이 × 항목당 시간 + 기본 시간이며, 길어질수록 항목당 시간이 줄어듭니다.
 */
export function getInputLimitMs(length: number): number {
  const step = Math.max(0, length - START_SEQUENCE_LENGTH);
  const perItemMs = Math.max(650, 1050 - step * 40);
  return Math.round(length * perItemMs + 1200);
}

/** 새 순서(길이 length)를 만듭니다. 같은 패드가 연달아 나와도 됩니다. */
export function createSequence(
  length: number = START_SEQUENCE_LENGTH,
  random: () => number = Math.random,
): number[] {
  const safeLength = Math.max(1, Math.floor(length));
  return Array.from({ length: safeLength }, () =>
    Math.min(PAD_COUNT - 1, Math.max(0, Math.floor(random() * PAD_COUNT))),
  );
}

/** 기존 순서 끝에 패드 하나를 더합니다. */
export function extendSequence(
  sequence: readonly number[],
  random: () => number = Math.random,
): number[] {
  const pad = Math.min(PAD_COUNT - 1, Math.max(0, Math.floor(random() * PAD_COUNT)));
  return [...sequence, pad];
}

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

const GRADE_TABLE: { grade: Grade; minLength: number; info: GradeInfo }[] = [
  {
    grade: "S",
    minLength: 12,
    info: {
      grade: "S",
      message: "12개 이상! 긴 순서도 덩어리로 기억하는 최고의 패턴 기억력이에요 🧠",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    minLength: 10,
    info: {
      grade: "A",
      message: "10개 이상! 4색 패드를 자유롭게 다루는 뛰어난 패턴 기억력이에요 ⚡",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    minLength: 8,
    info: {
      grade: "B",
      message: "8개 이상! 평균 이상의 패턴 기억력이에요 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    minLength: 6,
    info: {
      grade: "C",
      message: "6개 이상! 제법 긴 순서도 차근차근 기억해 내요 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    minLength: 0,
    info: {
      grade: "D",
      message: "3개 순서부터 차근차근 다시 도전해 보세요. 한 판 더! 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

/** 완성한 최고 순서 길이로 등급을 정합니다. */
export function getGrade(maxLength: number): GradeInfo {
  const safe = Math.max(0, Math.floor(maxLength));
  const found = GRADE_TABLE.find((row) => safe >= row.minLength);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

/** 다음 등급까지 몇 개를 더 완성해야 하는지 */
export function nextGradeGoal(maxLength: number): { grade: Grade; gap: number } | null {
  const safe = Math.max(0, Math.floor(maxLength));
  const target = [...GRADE_TABLE]
    .sort((a, b) => a.minLength - b.minLength)
    .find((row) => row.minLength > safe);
  if (!target) return null;
  return { grade: target.grade, gap: target.minLength - safe };
}

/** 완성한 최고 순서 길이로 완성한 라운드 수를 계산합니다 (3개 완성 = 1판). */
export function clearedRoundsFromMaxLength(maxLength: number): number {
  const safe = Math.floor(maxLength);
  if (safe < START_SEQUENCE_LENGTH) return 0;
  return safe - START_SEQUENCE_LENGTH + 1;
}

export interface SimonPatternRecord {
  /** 완성한 가장 긴 순서 길이 — 높을수록 좋습니다. */
  maxLength: number;
  /** 마지막으로 도전했던(실패한) 순서 길이 */
  reachedLength: number;
  /** 완성한 라운드 수 */
  clearedRounds: number;
  /** 맞게 누른 횟수 */
  correctTaps: number;
  /** 틀리게 누른 횟수 */
  wrongTaps: number;
  /** 입력 제한 시간을 넘겨 끝났는지 */
  timeout: boolean;
  /** 15개 순서를 모두 완성해 완주했는지 */
  perfect: boolean;
  /** 카운트다운을 뺀 실제 플레이 시간(ms) */
  playMs: number;
  date: string;
}

function isRecord(value: unknown): value is SimonPatternRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<SimonPatternRecord>;
  return (
    typeof record.maxLength === "number" &&
    Number.isFinite(record.maxLength) &&
    typeof record.reachedLength === "number" &&
    Number.isFinite(record.reachedLength) &&
    typeof record.clearedRounds === "number" &&
    Number.isFinite(record.clearedRounds) &&
    typeof record.correctTaps === "number" &&
    Number.isFinite(record.correctTaps) &&
    typeof record.wrongTaps === "number" &&
    Number.isFinite(record.wrongTaps) &&
    typeof record.timeout === "boolean" &&
    typeof record.perfect === "boolean" &&
    typeof record.playMs === "number" &&
    Number.isFinite(record.playMs) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): SimonPatternRecord[] {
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

export function saveRecord(record: SimonPatternRecord): {
  records: SimonPatternRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore =
    previous.length > 0 ? Math.max(...previous.map((item) => item.maxLength)) : null;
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
    isBest: bestBefore === null || record.maxLength > bestBefore,
  };
}
