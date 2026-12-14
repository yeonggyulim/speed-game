"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Badge from "@atoms/Badge";
import Button from "@atoms/Button";
import Link from "@atoms/Link";
import Text from "@atoms/Text";
import {
  COUNTDOWN_SECONDS,
  DIRECTION_CONFIG,
  GAME_DURATION_SECONDS,
  WRONG_PENALTY_SECONDS,
  accuracyRate,
  averageReactionMs,
  comboMultiplier,
  createNextPrompt,
  getGrade,
  getWindowMs,
  loadRecords,
  nextGradeGoal,
  requiredDirection,
  saveRecord,
  scoreForAnswer,
  type Direction,
  type Prompt,
} from "../../lib/arrowRush";

type Phase = "ready" | "countdown" | "playing" | "finished";

interface ActivePrompt {
  prompt: Prompt;
  appearedAt: number;
  expiresAt: number;
}

type FeedbackKind = "good" | "bad" | "miss";

interface Feedback {
  kind: FeedbackKind;
  text: string;
}

/** 카운트다운 한 칸당 시간(ms) */
const COUNTDOWN_STEP_MS = 700;
/** 시간이 끝난 뒤 결과 화면으로 넘어가기까지(ms) */
const RESULT_DELAY_MS = 900;
/** 맞힌 뒤 다음 화살표가 뜨기까지(ms) */
const NEXT_PROMPT_DELAY_MS = 160;
/** 틀린 뒤 다음 화살표가 뜨기까지(ms) */
const WRONG_NEXT_DELAY_MS = 420;
/** 놓친 뒤 다음 화살표가 뜨기까지(ms) */
const MISS_NEXT_DELAY_MS = 140;
/** 피드백 문구를 보여 주는 시간(ms) */
const FEEDBACK_MS = 450;
/** 스와이프로 인정하는 최소 이동 거리(px) */
const SWIPE_THRESHOLD_PX = 26;

const PAD_LAYOUT: (Direction | null)[] = [
  null,
  "up",
  null,
  "left",
  null,
  "right",
  null,
  "down",
  null,
];

const KEY_DIRECTIONS: Record<string, Direction> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  w: "up",
  s: "down",
  a: "left",
  d: "right",
};

export default function ArrowRushGame() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("ready");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_DURATION_SECONDS * 1000);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [missed, setMissed] = useState(0);
  const [combo, setCombo] = useState(0);
  const [prompt, setPrompt] = useState<Prompt | null>(null);
  const [promptWindowMs, setPromptWindowMs] = useState(1);
  const [promptRemainingMs, setPromptRemainingMs] = useState(0);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [bestScore, setBestScore] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("ready");
  const activeRef = useRef<ActivePrompt | null>(null);
  const previousPromptRef = useRef<Prompt | null>(null);
  const nextPromptAtRef = useRef(0);
  const promptIdRef = useRef(0);
  const endAtRef = useRef(0);
  const scoreRef = useRef(0);
  const correctRef = useRef(0);
  const wrongRef = useRef(0);
  const missedRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const reactionsRef = useRef<number[]>([]);
  const frameRef = useRef<number | null>(null);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestScore(records.length > 0 ? Math.max(...records.map((item) => item.score)) : null);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const showFeedback = useCallback((kind: FeedbackKind, text: string) => {
    setFeedback({ kind, text });
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => setFeedback(null), FEEDBACK_MS);
  }, []);

  const finishGame = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "finished";
    setPhase("finished");
    setTimeLeftMs(0);
    setPrompt(null);
    activeRef.current = null;
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    const finalScore = scoreRef.current;
    const finalCorrect = correctRef.current;
    const finalWrong = wrongRef.current;
    const finalMissed = missedRef.current;
    const finalAccuracy = accuracyRate(finalCorrect, finalWrong, finalMissed);
    const finalAvg = averageReactionMs(reactionsRef.current);

    const { isBest } = saveRecord({
      score: finalScore,
      correct: finalCorrect,
      wrong: finalWrong,
      missed: finalMissed,
      accuracy: finalAccuracy,
      avgReactionMs: finalAvg,
      maxCombo: maxComboRef.current,
      date: new Date().toISOString(),
    });

    const params = new URLSearchParams({
      score: String(finalScore),
      correct: String(finalCorrect),
      wrong: String(finalWrong),
      missed: String(finalMissed),
      accuracy: String(finalAccuracy),
      avg: String(finalAvg),
      combo: String(maxComboRef.current),
      new: isBest ? "1" : "0",
    });

    resultTimerRef.current = setTimeout(() => {
      router.push(`/arrow-rush/result?${params.toString()}`);
    }, RESULT_DELAY_MS);
  }, [router]);

  const spawnPrompt = useCallback((now: number) => {
    const handled = correctRef.current + wrongRef.current + missedRef.current;
    promptIdRef.current += 1;
    const next = createNextPrompt(handled, previousPromptRef.current, promptIdRef.current);
    previousPromptRef.current = next;
    const windowMs = getWindowMs(handled);
    activeRef.current = { prompt: next, appearedAt: now, expiresAt: now + windowMs };
    setPrompt(next);
    setPromptWindowMs(windowMs);
    setPromptRemainingMs(windowMs);
  }, []);

  const beginPlay = useCallback(() => {
    const now = performance.now();
    activeRef.current = null;
    previousPromptRef.current = null;
    promptIdRef.current = 0;
    scoreRef.current = 0;
    correctRef.current = 0;
    wrongRef.current = 0;
    missedRef.current = 0;
    comboRef.current = 0;
    maxComboRef.current = 0;
    reactionsRef.current = [];
    endAtRef.current = now + GAME_DURATION_SECONDS * 1000;
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setMissed(0);
    setCombo(0);
    setFeedback(null);
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
    setPrompt(null);
    spawnPrompt(now);
    nextPromptAtRef.current = now;
    phaseRef.current = "playing";
    setPhase("playing");
  }, [spawnPrompt]);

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

  // 남은 시간과 화살표 수명을 한 프레임 루프에서 함께 처리합니다.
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

      const active = activeRef.current;
      if (active) {
        if (now >= active.expiresAt) {
          missedRef.current += 1;
          comboRef.current = 0;
          setMissed(missedRef.current);
          setCombo(0);
          showFeedback("miss", "놓쳤다!");
          activeRef.current = null;
          setPrompt(null);
          nextPromptAtRef.current = now + MISS_NEXT_DELAY_MS;
        } else {
          setPromptRemainingMs(active.expiresAt - now);
        }
      } else if (now >= nextPromptAtRef.current) {
        spawnPrompt(now);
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
  }, [phase, finishGame, showFeedback, spawnPrompt]);

  const answer = useCallback(
    (direction: Direction) => {
      if (phaseRef.current !== "playing") return;
      const active = activeRef.current;
      if (!active) return;
      const now = performance.now();
      if (now >= active.expiresAt) return;

      if (direction === requiredDirection(active.prompt)) {
        const reactionMs = Math.round(now - active.appearedAt);
        const windowMs = active.expiresAt - active.appearedAt;
        comboRef.current += 1;
        if (comboRef.current > maxComboRef.current) {
          maxComboRef.current = comboRef.current;
        }
        const gained = scoreForAnswer(reactionMs, windowMs, comboRef.current);
        scoreRef.current += gained;
        correctRef.current += 1;
        reactionsRef.current.push(reactionMs);
        setScore(scoreRef.current);
        setCorrect(correctRef.current);
        setCombo(comboRef.current);
        const multiplier = comboMultiplier(comboRef.current);
        showFeedback(
          "good",
          comboRef.current >= 5 ? `+${gained} ×${multiplier.toFixed(2)}` : `+${gained}`,
        );
        activeRef.current = null;
        setPrompt(null);
        nextPromptAtRef.current = now + NEXT_PROMPT_DELAY_MS;
        return;
      }

      wrongRef.current += 1;
      comboRef.current = 0;
      endAtRef.current -= WRONG_PENALTY_SECONDS * 1000;
      setWrong(wrongRef.current);
      setCombo(0);
      showFeedback("bad", `반대로! -${WRONG_PENALTY_SECONDS}초`);
      activeRef.current = null;
      setPrompt(null);
      nextPromptAtRef.current = now + WRONG_NEXT_DELAY_MS;
      if (endAtRef.current - now <= 0) {
        setTimeLeftMs(0);
        finishGame();
      }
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
    activeRef.current = null;
    setPrompt(null);
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setMissed(0);
    setCombo(0);
    setFeedback(null);
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
    setCountdown(COUNTDOWN_SECONDS);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, []);

  // PC: 방향키·WASD로 입력하고, 시작 화면에서는 스페이스·엔터로 시작
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (phaseRef.current === "playing") {
        const direction = KEY_DIRECTIONS[event.key] ?? KEY_DIRECTIONS[event.key.toLowerCase()];
        if (direction) {
          event.preventDefault();
          answer(direction);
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
  }, [answer, startGame]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (phaseRef.current !== "playing") return;
    swipeStartRef.current = { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || phaseRef.current !== "playing") return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_THRESHOLD_PX) return;
    const direction: Direction =
      Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? "right" : "left") : (dy > 0 ? "down" : "up");
    answer(direction);
  };

  const secondsLeft = (timeLeftMs / 1000).toFixed(1);
  const timeRatio = Math.max(0, Math.min(1, timeLeftMs / (GAME_DURATION_SECONDS * 1000)));
  const windowRatio = Math.max(0, Math.min(1, promptRemainingMs / Math.max(1, promptWindowMs)));
  const grade = getGrade(score);
  const goal = nextGradeGoal(score);
  const accuracy =
    correct + wrong + missed > 0 ? accuracyRate(correct, wrong, missed) : 0;
  const isReverse = prompt?.kind === "reverse";

  return (
    <div className="mx-auto w-full max-w-md px-4">
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        {phase === "ready" && (
          <div className="flex flex-col items-center py-4">
            <Badge className="border-sky-500/40 bg-sky-500/15 text-sky-300">
              {GAME_DURATION_SECONDS}초 타임어택 · 화살표 러시
            </Badge>
            <p className="mt-4 text-5xl" aria-hidden="true">
              ⬆️⬇️⬅️➡️
            </p>
            <Text className="mt-4 text-lg font-bold text-white">
              화살표 방향으로 빠르게!
            </Text>
            <Text className="mt-2 text-center text-sm leading-6 text-gray-400">
              화면에 뜬 화살표를 보고 같은 방향을 누르세요.
              <br />
              <span className="font-bold text-rose-400">빨간 화살표</span>는 반대로! 그 방향의
              반대를 눌러야 해요.
              <br />
              틀리면 남은 시간이{" "}
              <span className="font-bold text-rose-400">-{WRONG_PENALTY_SECONDS}초</span>{" "}
              줄어듭니다.
            </Text>

            {bestScore !== null && bestScore > 0 && (
              <div className="mt-4 rounded-xl border border-gray-800 bg-black/50 px-4 py-2 text-sm text-gray-300">
                내 최고 기록:{" "}
                <span className="font-bold text-yellow-300">
                  {bestScore.toLocaleString()}점
                </span>
              </div>
            )}

            <Button
              onClick={startGame}
              className="mt-6 w-full rounded-full bg-sky-400 px-6 py-3.5 text-lg font-bold text-black transition-colors hover:bg-sky-300"
            >
              화살표 러시 시작
            </Button>
            <Text className="mt-3 text-center text-xs text-gray-500">
              방향 버튼을 누르거나 화면을 스와이프해도 돼요 · PC는 방향키·WASD
            </Text>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex flex-col items-center justify-center py-20">
            <Text className="text-sm text-gray-400">화살표가 뜰 준비를 해요</Text>
            <p className="mt-4 font-mono text-7xl font-black text-sky-400 tabular-nums">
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
                  {score.toLocaleString()}
                  <span className="ml-0.5 text-xs font-bold text-gray-400">점</span>
                </span>
                <span className={`text-xs font-bold ${grade.textClass}`}>
                  {grade.grade}등급
                </span>
              </div>
              <span
                className={`font-mono text-lg font-black tabular-nums ${
                  timeLeftMs <= 5000 ? "text-rose-400" : "text-sky-300"
                }`}
              >
                {secondsLeft}초
              </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-800">
              <div
                className={`h-full transition-all duration-75 ${
                  timeLeftMs <= 5000 ? "bg-rose-500" : "bg-sky-400"
                }`}
                style={{ width: `${timeRatio * 100}%` }}
              />
            </div>

            <div className="mt-2 flex h-6 items-center justify-between text-xs">
              <span className="text-gray-400">
                콤보 <strong className="text-amber-300">{combo}</strong>
                {combo >= 5 && (
                  <span className="ml-1 font-bold text-amber-300">
                    ×{comboMultiplier(combo).toFixed(2)}
                  </span>
                )}
                <span className="ml-2">
                  틀림 <strong className="text-rose-400">{wrong}</strong>
                </span>
              </span>
              {feedback && (
                <span
                  className={`font-bold ${
                    feedback.kind === "good"
                      ? "text-emerald-400"
                      : feedback.kind === "bad"
                        ? "text-rose-400"
                        : "text-orange-300"
                  }`}
                >
                  {feedback.text}
                </span>
              )}
            </div>

            <div
              onPointerDown={handlePointerDown}
              onPointerUp={handlePointerUp}
              onPointerCancel={() => {
                swipeStartRef.current = null;
              }}
              className={`relative mt-3 flex h-56 touch-none select-none flex-col items-center justify-center rounded-2xl border-2 bg-[#0b1220] transition-colors sm:h-64 ${
                isReverse ? "border-rose-500/70" : "border-sky-500/40"
              }`}
            >
              {prompt && phase === "playing" ? (
                <>
                  <span
                    key={prompt.id}
                    className={`animate-arrow-pop text-8xl leading-none ${
                      isReverse ? "text-rose-500" : "text-sky-300"
                    }`}
                    aria-hidden="true"
                  >
                    {DIRECTION_CONFIG[prompt.direction].arrow}
                  </span>
                  <span
                    className={`mt-3 rounded-full border px-3 py-0.5 text-xs font-black ${
                      isReverse
                        ? "border-rose-400 bg-rose-500/20 text-rose-300"
                        : "border-sky-400/60 bg-sky-500/10 text-sky-300"
                    }`}
                  >
                    {isReverse ? "반대로!" : "그대로!"}
                  </span>
                  <div className="absolute inset-x-4 bottom-3 h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div
                      className={`h-full ${isReverse ? "bg-rose-500" : "bg-sky-400"}`}
                      style={{ width: `${windowRatio * 100}%` }}
                    />
                  </div>
                </>
              ) : (
                <span className="text-sm text-gray-500">
                  {phase === "finished" ? "끝!" : "다음 화살표 준비 중…"}
                </span>
              )}
            </div>

            <div className="mx-auto mt-3 grid w-64 grid-cols-3 gap-2">
              {PAD_LAYOUT.map((direction, index) => {
                if (!direction) return <span key={`empty-${index}`} />;
                const config = DIRECTION_CONFIG[direction];
                return (
                  <button
                    key={direction}
                    type="button"
                    onClick={() => answer(direction)}
                    aria-label={`${config.label} 방향`}
                    className="flex aspect-square touch-manipulation select-none flex-col items-center justify-center rounded-xl border-2 border-gray-700 bg-gray-900 text-2xl font-black text-gray-100 transition-transform active:scale-95 active:border-sky-400 active:bg-gray-800"
                  >
                    {config.arrow}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {phase === "finished" && (
        <Text className="mt-4 text-center text-sm text-gray-400">
          {score.toLocaleString()}점! 결과 화면으로 이동합니다…
        </Text>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2">
          <p className="text-xs text-gray-400">다음 등급까지</p>
          <p
            className={`mt-1 text-lg font-bold ${
              phase === "ready" ? "text-gray-500" : grade.textClass
            }`}
          >
            {phase === "ready"
              ? "—"
              : goal === null
                ? "최고 등급!"
                : `${goal.gap.toLocaleString()}점`}
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2">
          <p className="text-xs text-gray-400">정확도</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">
            {phase === "ready" || correct + wrong + missed === 0 ? "—" : `${accuracy}%`}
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
