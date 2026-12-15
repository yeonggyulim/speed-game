"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Badge from "@atoms/Badge";
import Button from "@atoms/Button";
import Link from "@atoms/Link";
import Text from "@atoms/Text";
import {
  COUNTDOWN_SECONDS,
  GAME_DURATION_SECONDS,
  WRONG_PENALTY_SECONDS,
  accuracyRate,
  averageSolveMs,
  comboMultiplier,
  createProblem,
  getGrade,
  getLevel,
  getLevelRule,
  loadRecords,
  nextGradeGoal,
  saveRecord,
  scoreForAnswer,
  type Problem,
} from "../../lib/mathRush";

type Phase = "ready" | "countdown" | "playing" | "finished";
type AnswerKind = "idle" | "correct" | "wrong";

interface ActiveProblem {
  problem: Problem;
  shownAt: number;
}

/** 카운트다운 한 칸당 시간(ms) */
const COUNTDOWN_STEP_MS = 700;
/** 시간이 끝난 뒤 결과 화면으로 넘어가기까지(ms) */
const RESULT_DELAY_MS = 900;
/** 정답을 맞힌 뒤 다음 문제가 뜨기까지(ms) */
const CORRECT_NEXT_DELAY_MS = 320;
/** 틀린 뒤 다음 문제가 뜨기까지(ms) */
const WRONG_NEXT_DELAY_MS = 620;

const OPTION_KEYS = ["1", "2", "3", "4"];

export default function MathRushGame() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("ready");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_DURATION_SECONDS * 1000);
  const [score, setScore] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [wrong, setWrong] = useState(0);
  const [combo, setCombo] = useState(0);
  const [problem, setProblem] = useState<Problem | null>(null);
  const [answerKind, setAnswerKind] = useState<AnswerKind>("idle");
  const [chosen, setChosen] = useState<number | null>(null);
  const [gainText, setGainText] = useState("");
  const [bestScore, setBestScore] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("ready");
  const activeRef = useRef<ActiveProblem | null>(null);
  const problemIdRef = useRef(0);
  const lockedRef = useRef(false);
  const endAtRef = useRef(0);
  const scoreRef = useRef(0);
  const correctRef = useRef(0);
  const wrongRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const solveTimesRef = useRef<number[]>([]);
  const frameRef = useRef<number | null>(null);
  const nextTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestScore(records.length > 0 ? Math.max(...records.map((item) => item.score)) : null);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    };
  }, []);

  const finishGame = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "finished";
    setPhase("finished");
    setTimeLeftMs(0);
    setProblem(null);
    activeRef.current = null;
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    if (nextTimerRef.current) {
      clearTimeout(nextTimerRef.current);
      nextTimerRef.current = null;
    }

    const finalScore = scoreRef.current;
    const finalCorrect = correctRef.current;
    const finalWrong = wrongRef.current;
    const finalAccuracy = accuracyRate(finalCorrect, finalWrong);
    const finalAvg = averageSolveMs(solveTimesRef.current);

    const { isBest } = saveRecord({
      score: finalScore,
      correct: finalCorrect,
      wrong: finalWrong,
      accuracy: finalAccuracy,
      avgSolveMs: finalAvg,
      maxCombo: maxComboRef.current,
      maxLevel: getLevel(finalCorrect) + 1,
      date: new Date().toISOString(),
    });

    const params = new URLSearchParams({
      score: String(finalScore),
      correct: String(finalCorrect),
      wrong: String(finalWrong),
      accuracy: String(finalAccuracy),
      avg: String(finalAvg),
      combo: String(maxComboRef.current),
      new: isBest ? "1" : "0",
    });

    resultTimerRef.current = setTimeout(() => {
      router.push(`/math-rush/result?${params.toString()}`);
    }, RESULT_DELAY_MS);
  }, [router]);

  const spawnProblem = useCallback((now: number) => {
    problemIdRef.current += 1;
    const next = createProblem(correctRef.current, problemIdRef.current);
    activeRef.current = { problem: next, shownAt: now };
    setProblem(next);
    setAnswerKind("idle");
    setChosen(null);
    setGainText("");
    lockedRef.current = false;
  }, []);

  const beginPlay = useCallback(() => {
    const now = performance.now();
    activeRef.current = null;
    problemIdRef.current = 0;
    scoreRef.current = 0;
    correctRef.current = 0;
    wrongRef.current = 0;
    comboRef.current = 0;
    maxComboRef.current = 0;
    solveTimesRef.current = [];
    endAtRef.current = now + GAME_DURATION_SECONDS * 1000;
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setCombo(0);
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
    spawnProblem(now);
    phaseRef.current = "playing";
    setPhase("playing");
  }, [spawnProblem]);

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

  // 남은 시간 루프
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
      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [phase, finishGame]);

  const answer = useCallback(
    (option: number) => {
      if (phaseRef.current !== "playing" || lockedRef.current) return;
      const active = activeRef.current;
      if (!active) return;
      const now = performance.now();
      const solveMs = Math.round(now - active.shownAt);
      lockedRef.current = true;
      setChosen(option);

      if (option === active.problem.answer) {
        comboRef.current += 1;
        if (comboRef.current > maxComboRef.current) {
          maxComboRef.current = comboRef.current;
        }
        const gained = scoreForAnswer(solveMs, comboRef.current);
        scoreRef.current += gained;
        correctRef.current += 1;
        solveTimesRef.current.push(solveMs);
        setScore(scoreRef.current);
        setCorrect(correctRef.current);
        setCombo(comboRef.current);
        setAnswerKind("correct");
        const multiplier = comboMultiplier(comboRef.current);
        setGainText(
          comboRef.current >= 3 ? `+${gained} ×${multiplier.toFixed(1)}` : `+${gained}`,
        );
        nextTimerRef.current = setTimeout(() => {
          if (phaseRef.current !== "playing") return;
          spawnProblem(performance.now());
        }, CORRECT_NEXT_DELAY_MS);
        return;
      }

      wrongRef.current += 1;
      comboRef.current = 0;
      endAtRef.current -= WRONG_PENALTY_SECONDS * 1000;
      setWrong(wrongRef.current);
      setCombo(0);
      setAnswerKind("wrong");
      setGainText(`-${WRONG_PENALTY_SECONDS}초`);

      if (endAtRef.current - now <= 0) {
        setTimeLeftMs(0);
        finishGame();
        return;
      }

      nextTimerRef.current = setTimeout(() => {
        if (phaseRef.current !== "playing") return;
        spawnProblem(performance.now());
      }, WRONG_NEXT_DELAY_MS);
    },
    [finishGame, spawnProblem],
  );

  const startGame = useCallback(() => {
    if (phaseRef.current === "playing" || phaseRef.current === "countdown") return;
    if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    if (nextTimerRef.current) clearTimeout(nextTimerRef.current);
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    activeRef.current = null;
    lockedRef.current = false;
    setProblem(null);
    setAnswerKind("idle");
    setChosen(null);
    setGainText("");
    setScore(0);
    setCorrect(0);
    setWrong(0);
    setCombo(0);
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
    setCountdown(COUNTDOWN_SECONDS);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, []);

  // PC: 숫자키 1~4로 보기 선택, 시작 화면에서는 스페이스·엔터로 시작
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (phaseRef.current === "playing") {
        const index = OPTION_KEYS.indexOf(event.key);
        if (index >= 0) {
          const active = activeRef.current;
          if (!active) return;
          const option = active.problem.options[index];
          if (option === undefined) return;
          event.preventDefault();
          answer(option);
        }
        return;
      }
      if (phaseRef.current === "ready" && (event.code === "Space" || event.key === "Enter")) {
        event.preventDefault();
        startGame();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [answer, startGame]);

  const secondsLeft = (timeLeftMs / 1000).toFixed(1);
  const timeRatio = Math.max(0, Math.min(1, timeLeftMs / (GAME_DURATION_SECONDS * 1000)));
  const grade = getGrade(score);
  const goal = nextGradeGoal(score);
  const accuracy = correct + wrong > 0 ? accuracyRate(correct, wrong) : 0;
  const levelRule = getLevelRule(correct);

  return (
    <div className="mx-auto w-full max-w-md px-4">
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        {phase === "ready" && (
          <div className="flex flex-col items-center py-4">
            <Badge className="border-amber-500/40 bg-amber-500/15 text-amber-300">
              {GAME_DURATION_SECONDS}초 타임어택 · 암산 러시
            </Badge>
            <p className="mt-4 text-5xl font-black" aria-hidden="true">
              7 × 8
            </p>
            <Text className="mt-4 text-lg font-bold text-white">
              계산하고, 바로 누르세요!
            </Text>
            <Text className="mt-2 text-center text-sm leading-6 text-gray-400">
              화면에 뜬 계산식의 정답을 보기 네 개 중에서 고르면 됩니다.
              <br />
              맞히면 콤보가 쌓이고, 틀리면 남은 시간이{" "}
              <span className="font-bold text-rose-400">-{WRONG_PENALTY_SECONDS}초</span>{" "}
              줄어듭니다.
              <br />
              4문제마다 단계가 올라가 계산이 조금씩 어려워져요.
            </Text>

            {bestScore !== null && bestScore > 0 && (
              <div className="mt-4 rounded-xl border border-gray-800 bg-black/50 px-4 py-2 text-sm text-gray-300">
                내 최고 기록:{" "}
                <span className="font-bold text-yellow-300">{bestScore.toLocaleString()}점</span>
              </div>
            )}

            <Button
              onClick={startGame}
              className="mt-6 w-full rounded-full bg-amber-400 px-6 py-3.5 text-lg font-bold text-black transition-colors hover:bg-amber-300"
            >
              암산 러시 시작
            </Button>
            <Text className="mt-3 text-center text-xs text-gray-500">
              보기를 눌러도 되고, PC에서는 숫자키 1~4로 골라도 돼요
            </Text>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex flex-col items-center justify-center py-20">
            <Text className="text-sm text-gray-400">머릿속 계산기를 켜는 중</Text>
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
                  {score.toLocaleString()}
                  <span className="ml-0.5 text-xs font-bold text-gray-400">점</span>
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
                콤보 <strong className="text-amber-300">{combo}</strong>
                {combo >= 3 && (
                  <span className="ml-1 font-bold text-amber-300">
                    ×{comboMultiplier(combo).toFixed(1)}
                  </span>
                )}
                <span className="ml-2">
                  틀림 <strong className="text-rose-400">{wrong}</strong>
                </span>
              </span>
              {gainText && (
                <span
                  className={`font-bold ${
                    answerKind === "correct" ? "text-emerald-400" : "text-rose-400"
                  }`}
                >
                  {gainText}
                </span>
              )}
            </div>

            <div
              className={`mt-3 rounded-2xl border-2 bg-[#151006] px-4 py-6 text-center transition-colors ${
                answerKind === "correct"
                  ? "border-emerald-500/60"
                  : answerKind === "wrong"
                    ? "border-rose-500/60"
                    : "border-amber-500/40"
              }`}
            >
              {problem && phase === "playing" ? (
                <>
                  <p className="font-mono text-4xl font-black tracking-tight text-white sm:text-5xl">
                    {problem.left} {problem.operator} {problem.right} = ?
                  </p>
                  <p className="mt-3 text-xs text-gray-500">{levelRule.title}</p>
                </>
              ) : (
                <p className="text-sm text-gray-500">
                  {phase === "finished" ? "끝!" : "다음 문제를 만드는 중…"}
                </p>
              )}
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              {(problem?.options ?? [0, 1, 2, 3]).map((option, index) => {
                const isAnswer = problem ? option === problem.answer : false;
                const isChosen = chosen === option;
                const showAnswer = answerKind !== "idle" && isAnswer;
                const showWrong = answerKind === "wrong" && isChosen && !isAnswer;
                return (
                  <button
                    key={`${problem?.id ?? 0}-${index}-${option}`}
                    type="button"
                    onClick={() => answer(option)}
                    disabled={!problem || phase !== "playing"}
                    aria-label={`보기 ${index + 1}: ${option}`}
                    className={`flex touch-manipulation select-none items-center justify-center gap-2 rounded-xl border-2 px-3 py-4 font-mono text-2xl font-black tabular-nums transition-colors ${
                      showAnswer
                        ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                        : showWrong
                          ? "border-rose-400 bg-rose-500/20 text-rose-300"
                          : "border-gray-700 bg-gray-900 text-gray-100 active:border-amber-400 active:bg-gray-800"
                    }`}
                  >
                    {problem ? option.toLocaleString() : "—"}
                    <span className="text-[10px] font-bold text-gray-500">{index + 1}</span>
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
            {phase === "ready" || correct + wrong === 0 ? "—" : `${accuracy}%`}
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
