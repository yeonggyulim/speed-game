export const TOTAL_QUESTIONS = 20;
export const COUNTDOWN_SECONDS = 3;
export const MAX_RECORDS = 10;
export const PENALTY_SECONDS = 1.0;
const STORAGE_KEY = "rpsRushRecords";

export type Hand = "rock" | "scissors" | "paper";
export type Directive = "win" | "lose";

export interface Question {
  id: number;
  opponentHand: Hand;
  directive: Directive;
}

export const HAND_CONFIG: Record<
  Hand,
  { label: string; icon: string; beats: Hand; losesTo: Hand }
> = {
  rock: { label: "바위", icon: "✊", beats: "scissors", losesTo: "paper" },
  scissors: { label: "가위", icon: "✌️", beats: "paper", losesTo: "rock" },
  paper: { label: "보", icon: "🖐️", beats: "rock", losesTo: "scissors" },
};

export const DIRECTIVE_CONFIG: Record<
  Directive,
  {
    label: string;
    description: string;
    badgeClass: string;
    textClass: string;
    borderClass: string;
  }
> = {
  win: {
    label: "이겨라!",
    description: "상대를 이기는 손을 내세요",
    badgeClass: "bg-emerald-500 text-black border-emerald-400 font-black",
    textClass: "text-emerald-400",
    borderClass: "border-emerald-500/50",
  },
  lose: {
    label: "져라!",
    description: "상대에게 지는 손을 내세요",
    badgeClass: "bg-rose-500 text-white border-rose-400 font-black",
    textClass: "text-rose-400",
    borderClass: "border-rose-500/50",
  },
};

/** 지시어와 상대 손에 대한 정답 손을 계산합니다. */
export function getCorrectHand(opponent: Hand, directive: Directive): Hand {
  if (directive === "win") {
    // 상대가 바위면 이기려면 보, 가위면 바위, 보면 가위
    return HAND_CONFIG[opponent].losesTo;
  }
  // 상대에게 지려면 상대가 이기는 손을 내야 함
  return HAND_CONFIG[opponent].beats;
}

const ALL_HANDS: Hand[] = ["rock", "scissors", "paper"];
const ALL_DIRECTIVES: Directive[] = ["win", "lose"];

function pickRandom<T>(list: T[]): T {
  return list[Math.floor(Math.random() * list.length)];
}

/** 20개의 가위바위보 문제를 생성합니다. 같은 손+지시어 조합이 3번 이상 연속되지 않도록 합니다. */
export function generateQuestions(total = TOTAL_QUESTIONS): Question[] {
  const result: Question[] = [];
  let prevOpponent: Hand | null = null;
  let prevDirective: Directive | null = null;
  let repeatCount = 0;

  for (let i = 0; i < total; i += 1) {
    let opponent = pickRandom(ALL_HANDS);
    let directive = pickRandom(ALL_DIRECTIVES);

    if (opponent === prevOpponent && directive === prevDirective) {
      repeatCount += 1;
      if (repeatCount >= 2) {
        // 중복 방지: 다른 지시어로 뒤집기
        directive = directive === "win" ? "lose" : "win";
        repeatCount = 0;
      }
    } else {
      repeatCount = 0;
    }

    result.push({
      id: i + 1,
      opponentHand: opponent,
      directive,
    });

    prevOpponent = opponent;
    prevDirective = directive;
  }

  return result;
}

export type Grade = "S" | "A" | "B" | "C" | "D";

export interface GradeInfo {
  grade: Grade;
  message: string;
  textClass: string;
  badgeClass: string;
  barClass: string;
}

/** 총 기록(순수 시간 + 오답 패널티) 기준 등급표 — 낮을수록 좋습니다. */
const GRADE_TABLE: { grade: Grade; maxSeconds: number; info: GradeInfo }[] = [
  {
    grade: "S",
    maxSeconds: 12.0,
    info: {
      grade: "S",
      message: "12초 이하! 뇌 정지 없이 반사적으로 손이 나갔어요 ⚡",
      textClass: "text-yellow-300",
      badgeClass: "bg-yellow-400 text-black border-yellow-300",
      barClass: "bg-yellow-400",
    },
  },
  {
    grade: "A",
    maxSeconds: 16.0,
    info: {
      grade: "A",
      message: "16초 이하! 빠른 인지 전환 능력을 가졌어요 🎯",
      textClass: "text-blue-400",
      badgeClass: "bg-blue-500 text-white border-blue-400",
      barClass: "bg-blue-500",
    },
  },
  {
    grade: "B",
    maxSeconds: 21.0,
    info: {
      grade: "B",
      message: "21초 이하! 평균보다 똑똑하게 잘 피했어요 👍",
      textClass: "text-green-400",
      badgeClass: "bg-green-500 text-white border-green-400",
      barClass: "bg-green-500",
    },
  },
  {
    grade: "C",
    maxSeconds: 27.0,
    info: {
      grade: "C",
      message: "‘져라’에서 멈칫했나요? 다음엔 더 빨라져요 💪",
      textClass: "text-purple-400",
      badgeClass: "bg-purple-500 text-white border-purple-400",
      barClass: "bg-purple-500",
    },
  },
  {
    grade: "D",
    maxSeconds: Infinity,
    info: {
      grade: "D",
      message: "지시어 색상과 글자를 먼저 보는 습관을 들여보세요 🌱",
      textClass: "text-gray-400",
      badgeClass: "bg-gray-600 text-white border-gray-500",
      barClass: "bg-gray-500",
    },
  },
];

export function getGrade(totalSeconds: number): GradeInfo {
  const found = GRADE_TABLE.find((row) => totalSeconds <= row.maxSeconds);
  return (found ?? GRADE_TABLE[GRADE_TABLE.length - 1]).info;
}

export function formatSeconds(sec: number): string {
  return `${sec.toFixed(2)}초`;
}

export interface RpsRushRecord {
  /** 총 기록 (순수 소요시간 + 오답 패널티 초) — 낮을수록 좋습니다. */
  totalSeconds: number;
  /** 순수 플레이 시간 (초) */
  rawSeconds: number;
  /** 정답 수 */
  correctCount: number;
  /** 오답 수 */
  wrongCount: number;
  /** 추가된 패널티 초 */
  penaltySeconds: number;
  date: string;
}

function isRecord(value: unknown): value is RpsRushRecord {
  if (!value || typeof value !== "object") return false;
  const record = value as Partial<RpsRushRecord>;
  return (
    typeof record.totalSeconds === "number" &&
    Number.isFinite(record.totalSeconds) &&
    typeof record.rawSeconds === "number" &&
    Number.isFinite(record.rawSeconds) &&
    typeof record.correctCount === "number" &&
    Number.isFinite(record.correctCount) &&
    typeof record.wrongCount === "number" &&
    Number.isFinite(record.wrongCount) &&
    typeof record.penaltySeconds === "number" &&
    Number.isFinite(record.penaltySeconds) &&
    typeof record.date === "string"
  );
}

export function loadRecords(): RpsRushRecord[] {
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

export function saveRecord(record: RpsRushRecord): {
  records: RpsRushRecord[];
  isBest: boolean;
} {
  const previous = loadRecords();
  const bestBefore =
    previous.length > 0
      ? Math.min(...previous.map((item) => item.totalSeconds))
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
    isBest: bestBefore === null || record.totalSeconds < bestBefore,
  };
}
