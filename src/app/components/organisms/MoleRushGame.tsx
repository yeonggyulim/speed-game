"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Badge from "@atoms/Badge";
import Button from "@atoms/Button";
import Link from "@atoms/Link";
import Text from "@atoms/Text";
import {
  COUNTDOWN_SECONDS,
  EMPTY_TAP_PENALTY_SECONDS,
  GAME_DURATION_SECONDS,
  HOLE_COUNT,
  MAX_CONCURRENT_MOLES,
  averageReactionMs,
  catchRate,
  getGrade,
  getMoleUpMs,
  getSpawnIntervalMs,
  loadRecords,
  nextGradeGoal,
  pickEmptyHole,
  saveRecord,
} from "../../lib/moleRush";

type Phase = "ready" | "countdown" | "playing" | "finished";

interface HoleState {
  moleId: number | null;
  appearedAt: number;
  expiresAt: number;
}

type FeedbackType = "catch" | "escape" | "empty";

interface Feedback {
  type: FeedbackType;
  text: string;
  hole: number | null;
}

/** 카운트다운 한 칸당 시간(ms) */
const COUNTDOWN_STEP_MS = 700;
/** 시간이 끝난 뒤 결과 화면으로 넘어가기까지(ms) */
const RESULT_DELAY_MS = 900;
/** 피드백 문구를 보여 주는 시간(ms) */
const FEEDBACK_MS = 420;

function createEmptyHoles(): HoleState[] {
  return Array.from({ length: HOLE_COUNT }, () => ({
    moleId: null,
    appearedAt: 0,
    expiresAt: 0,
  }));
}

export default function MoleRushGame() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("ready");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_DURATION_SECONDS * 1000);
  const [holes, setHoles] = useState<HoleState[]>(createEmptyHoles);
  const [caught, setCaught] = useState(0);
  const [escaped, setEscaped] = useState(0);
  const [emptyTaps, setEmptyTaps] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [bestCaught, setBestCaught] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("ready");
  const holesRef = useRef<HoleState[]>(createEmptyHoles());
  const caughtRef = useRef(0);
  const escapedRef = useRef(0);
  const emptyTapsRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const reactionsRef = useRef<number[]>([]);
  const endAtRef = useRef(0);
  const nextSpawnAtRef = useRef(0);
  const moleIdRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestCaught(
      records.length > 0 ? Math.max(...records.map((item) => item.caught)) : null,
    );
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const showFeedback = useCallback(
    (type: FeedbackType, text: string, hole: number | null) => {
      setFeedback({ type, text, hole });
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
      feedbackTimerRef.current = setTimeout(() => setFeedback(null), FEEDBACK_MS);
    },
    [],
  );

  const finishGame = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "finished";
    setPhase("finished");
    setTimeLeftMs(0);
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    const finalCaught = caughtRef.current;
    const finalEscaped = escapedRef.current;
    const finalEmpty = emptyTapsRef.current;
    const finalAccuracy = catchRate(finalCaught, finalEscaped);
    const finalAvg = averageReactionMs(reactionsRef.current);

    const { isBest } = saveRecord({
      caught: finalCaught,
      escaped: finalEscaped,
      emptyTaps: finalEmpty,
      accuracy: finalAccuracy,
      avgReactionMs: finalAvg,
      maxCombo: maxComboRef.current,
      date: new Date().toISOString(),
    });

    const params = new URLSearchParams({
      caught: String(finalCaught),
      escaped: String(finalEscaped),
      empty: String(finalEmpty),
      accuracy: String(finalAccuracy),
      avg: String(finalAvg),
      combo: String(maxComboRef.current),
      new: isBest ? "1" : "0",
    });

    resultTimerRef.current = setTimeout(() => {
      router.push(`/mole-rush/result?${params.toString()}`);
    }, RESULT_DELAY_MS);
  }, [router]);

  const beginPlay = useCallback(() => {
    const now = performance.now();
    holesRef.current = createEmptyHoles();
    caughtRef.current = 0;
    escapedRef.current = 0;
    emptyTapsRef.current = 0;
    comboRef.current = 0;
    maxComboRef.current = 0;
    reactionsRef.current = [];
    moleIdRef.current = 0;
    endAtRef.current = now + GAME_DURATION_SECONDS * 1000;
    nextSpawnAtRef.current = now + 320;
    setHoles(holesRef.current);
    setCaught(0);
    setEscaped(0);
    setEmptyTaps(0);
    setCombo(0);
    setFeedback(null);
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
    phaseRef.current = "playing";
    setPhase("playing");
  }, []);

  // 3 · 2 · 1 카운트다운
  useEffect(() => {
    if (phase !== "countdown") return;
    if (countdown <= 0) {
      beginPlay();
      return;
    }
    const timer = setTimeout(() => setCountdown((value) => value - 1), COUNTDOWN_STEP_MS);
    return () => clearTimeout(timer);
  }, [phase, countdown, beginPlay]);

  // 두더지 등장·퇴장과 남은 시간을 한 프레임 루프에서 함께 처리합니다.
  useEffect(() => {
    if (phase !== "playing") return;

    const tick = () => {
      const now = performance.now();
      const remaining = endAtRef.current - now;
      setTimeLeftMs(Math.max(0, remaining));
      if (remaining <= 0) {
        finishGame();
        return;
      }

      let nextHoles = holesRef.current;
      let changed = false;

      // 시간이 다 된 두더지는 놓친 것으로 처리
      let expired = 0;
      nextHoles = nextHoles.map((hole) => {
        if (hole.moleId !== null && now >= hole.expiresAt) {
          expired += 1;
          changed = true;
          return { moleId: null, appearedAt: 0, expiresAt: 0 };
        }
        return hole;
      });
      if (expired > 0) {
        escapedRef.current += expired;
        comboRef.current = 0;
        setEscaped(escapedRef.current);
        setCombo(0);
        showFeedback(
          "escape",
          expired > 1 ? `놓침 ${expired}마리` : "놓쳤다!",
          null,
        );
      }

      // 잡은 수에 따라 점점 빨라지는 두더지 등장
      let spawned = 0;
      while (now >= nextSpawnAtRef.current && spawned < 2) {
        const activeCount = nextHoles.filter((hole) => hole.moleId !== null).length;
        if (activeCount >= MAX_CONCURRENT_MOLES) break;
        const index = pickEmptyHole(nextHoles.map((hole) => hole.moleId));
        if (index < 0) break;
        moleIdRef.current += 1;
        const moleId = moleIdRef.current;
        const upMs = getMoleUpMs(caughtRef.current);
        nextHoles = nextHoles.map((hole, holeIndex) =>
          holeIndex === index
            ? { moleId, appearedAt: now, expiresAt: now + upMs }
            : hole,
        );
        nextSpawnAtRef.current += getSpawnIntervalMs(caughtRef.current);
        spawned += 1;
        changed = true;
      }

      if (changed) {
        holesRef.current = nextHoles;
        setHoles(nextHoles);
      }

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [phase, finishGame, showFeedback]);

  const handleHoleTap = useCallback(
    (index: number) => {
      if (phaseRef.current !== "playing") return;
      const now = performance.now();
      const hole = holesRef.current[index];
      if (!hole) return;

      if (hole.moleId === null) {
        emptyTapsRef.current += 1;
        comboRef.current = 0;
        setEmptyTaps(emptyTapsRef.current);
        setCombo(0);
        endAtRef.current -= EMPTY_TAP_PENALTY_SECONDS * 1000;
        const remaining = endAtRef.current - now;
        setTimeLeftMs(Math.max(0, remaining));
        showFeedback(
          "empty",
          `빈 구멍 -${EMPTY_TAP_PENALTY_SECONDS}초`,
          index,
        );
        if (remaining <= 0) finishGame();
        return;
      }

      reactionsRef.current.push(Math.round(now - hole.appearedAt));
      const nextCaught = caughtRef.current + 1;
      caughtRef.current = nextCaught;
      comboRef.current += 1;
      if (comboRef.current > maxComboRef.current) {
        maxComboRef.current = comboRef.current;
      }
      setCaught(nextCaught);
      setCombo(comboRef.current);

      const nextHoles = holesRef.current.map((item, holeIndex) =>
        holeIndex === index
          ? { moleId: null, appearedAt: 0, expiresAt: 0 }
          : item,
      );
      holesRef.current = nextHoles;
      setHoles(nextHoles);

      showFeedback(
        "catch",
        comboRef.current >= 2 ? `+1 · ${comboRef.current}콤보` : "+1",
        index,
      );
    },
    [finishGame, showFeedback],
  );

  const startGame = useCallback(() => {
    if (phaseRef.current === "playing" || phaseRef.current === "countdown") return;
    if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    holesRef.current = createEmptyHoles();
    setHoles(holesRef.current);
    setCaught(0);
    setEscaped(0);
    setEmptyTaps(0);
    setCombo(0);
    setFeedback(null);
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
    setCountdown(COUNTDOWN_SECONDS);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, []);

  // PC: 숫자키 1~9로 구멍을 누르고, 시작 화면에서는 스페이스·엔터로 시작
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (phaseRef.current === "playing") {
        const digit = Number(event.key);
        if (Number.isInteger(digit) && digit >= 1 && digit <= HOLE_COUNT) {
          event.preventDefault();
          handleHoleTap(digit - 1);
        }
        return;
      }
      if (
        phaseRef.current === "ready" &&
        (event.code === "Space" || event.key === "Enter")
      ) {
        event.preventDefault();
        startGame();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleHoleTap, startGame]);

  const secondsLeft = (timeLeftMs / 1000).toFixed(1);
  const timeRatio = Math.max(0, Math.min(1, timeLeftMs / (GAME_DURATION_SECONDS * 1000)));
  const grade = getGrade(caught);
  const goal = nextGradeGoal(caught);
  const appearRate = caught + escaped > 0 ? catchRate(caught, escaped) : 0;

  return (
    <div className="mx-auto w-full max-w-md px-4">
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        {phase === "ready" && (
          <div className="flex flex-col items-center py-4">
            <Badge className="border-amber-500/40 bg-amber-500/15 text-amber-300">
              {GAME_DURATION_SECONDS}초 타임어택 · 두더지 잡기
            </Badge>
            <p className="mt-4 text-5xl" aria-hidden="true">
              🐹
            </p>
            <Text className="mt-4 text-lg font-bold text-white">
              올라오는 두더지만 빠르게 잡으세요
            </Text>
            <Text className="mt-2 text-center text-sm leading-6 text-gray-400">
              3×3 구멍에서 두더지가 불쑥 올라옵니다.
              <br />
              잡으면 +1, 도망가면 놓친 기록이 남아요.
              <br />
              빈 구멍을 누르면 남은 시간이{" "}
              <span className="font-bold text-rose-400">
                -{EMPTY_TAP_PENALTY_SECONDS}초
              </span>{" "}
              줄어듭니다.
            </Text>

            {bestCaught !== null && bestCaught > 0 && (
              <div className="mt-4 rounded-xl border border-gray-800 bg-black/50 px-4 py-2 text-sm text-gray-300">
                내 최고 기록:{" "}
                <span className="font-bold text-yellow-300">{bestCaught}마리</span>
              </div>
            )}

            <Button
              onClick={startGame}
              className="mt-6 w-full rounded-full bg-amber-400 px-6 py-3.5 text-lg font-bold text-black transition-colors hover:bg-amber-300"
            >
              두더지 잡기 시작
            </Button>
            <Text className="mt-3 text-xs text-gray-500">
              PC에서는 숫자키 1~9로도 잡을 수 있어요
            </Text>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex flex-col items-center justify-center py-20">
            <Text className="text-sm text-gray-400">두더지가 나올 준비를 해요</Text>
            <p className="mt-4 font-mono text-7xl font-black text-amber-400 tabular-nums">
              {Math.max(1, countdown)}
            </p>
            <Text className="mt-4 text-xs text-gray-500">숫자가 사라지면 바로 시작!</Text>
          </div>
        )}

        {(phase === "playing" || phase === "finished") && (
          <div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="font-mono text-lg font-black tabular-nums text-white">
                  {caught}
                  <span className="ml-0.5 text-xs font-bold text-gray-400">마리</span>
                </span>
                <span className={`text-xs font-bold ${grade.textClass}`}>
                  {grade.grade}등급
                </span>
              </div>
              <span
                className={`font-mono text-lg font-black tabular-nums ${
                  timeLeftMs <= 5000 ? "text-rose-400" : "text-amber-300"
                }`}
              >
                {secondsLeft}초
              </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-800">
              <div
                className={`h-full transition-all duration-75 ${
                  timeLeftMs <= 5000 ? "bg-rose-500" : "bg-amber-400"
                }`}
                style={{ width: `${timeRatio * 100}%` }}
              />
            </div>

            <div className="mt-2 flex h-6 items-center justify-between text-xs">
              <span className="text-gray-400">
                놓침 <strong className="text-rose-400">{escaped}</strong> · 빈 구멍{" "}
                <strong className="text-gray-300">{emptyTaps}</strong>
                {combo >= 2 && (
                  <span className="ml-2 font-bold text-amber-300">{combo}콤보 🔥</span>
                )}
              </span>
              {feedback && (
                <span
                  className={`font-bold ${
                    feedback.type === "catch"
                      ? "text-emerald-400"
                      : feedback.type === "empty"
                        ? "text-rose-400"
                        : "text-orange-300"
                  }`}
                >
                  {feedback.text}
                </span>
              )}
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-2xl bg-[#1a1208] p-2.5">
              {holes.map((hole, index) => {
                const hasMole = hole.moleId !== null && phase === "playing";
                const ring =
                  feedback?.hole === index
                    ? feedback.type === "catch"
                      ? "ring-2 ring-emerald-400"
                      : "ring-2 ring-rose-500"
                    : "";
                return (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleHoleTap(index)}
                    aria-label={`${index + 1}번 구멍${hasMole ? " 두더지" : ""}`}
                    className={`relative aspect-square touch-manipulation select-none overflow-hidden rounded-xl border-2 border-amber-900/70 bg-gradient-to-b from-[#4a2f18] to-[#241407] transition-transform active:scale-95 ${ring}`}
                  >
                    <span className="pointer-events-none absolute bottom-[14%] left-1/2 h-[30%] w-[66%] -translate-x-1/2 rounded-[50%] bg-black/70" />
                    {hasMole && (
                      <span
                        key={hole.moleId ?? undefined}
                        className="animate-mole-pop pointer-events-none absolute inset-x-0 bottom-[20%] flex justify-center text-4xl leading-none sm:text-5xl"
                      >
                        🐹
                      </span>
                    )}
                    <span className="pointer-events-none absolute left-1.5 top-1 text-[10px] font-bold text-amber-200/30">
                      {index + 1}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {phase === "finished" && (
        <Text className="mt-4 text-center text-sm text-gray-400">
          {caught}마리 잡았어요! 결과 화면으로 이동합니다…
        </Text>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2">
          <p className="text-xs text-gray-400">다음 등급까지</p>
          <p className={`mt-1 text-lg font-bold ${phase === "ready" ? "text-gray-500" : grade.textClass}`}>
            {phase === "ready"
              ? "—"
              : goal === null
                ? "최고 등급!"
                : `${goal.gap}마리`}
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2">
          <p className="text-xs text-gray-400">명중률</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">
            {phase === "ready" || caught + escaped === 0 ? "—" : `${appearRate}%`}
          </p>
        </div>
      </div>

      <div className="mt-6 flex justify-center">
        <Link href="/" className="text-sm text-gray-400 hover:text-white">
          ← 게임 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
