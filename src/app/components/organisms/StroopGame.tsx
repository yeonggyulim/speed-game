"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@atoms/Button";
import Text from "@atoms/Text";
import {
  COLORS,
  ERROR_PENALTY_MS,
  ROUNDS,
  colorByKey,
  formatSeconds,
  loadRecords,
  makePrompt,
  saveRecord,
  type ColorKey,
  type StroopPrompt,
} from "../../lib/stroop";

type Phase = "idle" | "playing";

/** 정답/오답 표시를 보여 주는 아주 짧은 텀(ms) */
const FEEDBACK_MS = 160;

const StroopGame: React.FC = () => {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [prompt, setPrompt] = useState<StroopPrompt | null>(null);
  const [answered, setAnswered] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [flash, setFlash] = useState<"correct" | "wrong" | null>(null);
  const [bestMs, setBestMs] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("idle");
  const promptRef = useRef<StroopPrompt | null>(null);
  const answeredRef = useRef(0);
  const correctRef = useRef(0);
  const wrongRef = useRef(0);
  const totalRef = useRef(0);
  const startRef = useRef(0);
  const lockedRef = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestMs(records.length > 0 ? Math.min(...records.map((record) => record.totalMs)) : null);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const finishGame = useCallback(
    (finalCorrect: number, finalWrong: number, totalMs: number) => {
      phaseRef.current = "idle";
      setPhase("idle");
      const { records, isBest } = saveRecord({
        totalMs,
        correct: finalCorrect,
        wrong: finalWrong,
        date: new Date().toISOString(),
      });
      setBestMs(Math.min(...records.map((record) => record.totalMs)));
      router.push(
        `/stroop/result?total=${Math.round(totalMs)}&correct=${finalCorrect}&wrong=${finalWrong}&new=${
          isBest ? 1 : 0
        }`,
      );
    },
    [router],
  );

  const startGame = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    const next = makePrompt();
    promptRef.current = next;
    answeredRef.current = 0;
    correctRef.current = 0;
    wrongRef.current = 0;
    totalRef.current = 0;
    lockedRef.current = false;
    startRef.current = performance.now();

    setPrompt(next);
    setAnswered(0);
    setCorrectCount(0);
    setWrongCount(0);
    setFlash(null);
    phaseRef.current = "playing";
    setPhase("playing");
  }, []);

  const handleAnswer = useCallback(
    (key: ColorKey) => {
      const current = promptRef.current;
      if (phaseRef.current !== "playing" || lockedRef.current || !current) return;
      lockedRef.current = true;

      const elapsed = performance.now() - startRef.current;
      const isCorrect = key === current.inkKey;
      const nextCorrect = isCorrect ? correctRef.current + 1 : correctRef.current;
      const nextWrong = isCorrect ? wrongRef.current : wrongRef.current + 1;
      const totalMs = totalRef.current + elapsed + (isCorrect ? 0 : ERROR_PENALTY_MS);

      correctRef.current = nextCorrect;
      wrongRef.current = nextWrong;
      totalRef.current = totalMs;
      setCorrectCount(nextCorrect);
      setWrongCount(nextWrong);
      setFlash(isCorrect ? "correct" : "wrong");

      if (answeredRef.current + 1 >= ROUNDS) {
        finishGame(nextCorrect, nextWrong, totalMs);
        return;
      }

      answeredRef.current += 1;
      setAnswered(answeredRef.current);

      timeoutRef.current = setTimeout(() => {
        const next = makePrompt(promptRef.current);
        promptRef.current = next;
        startRef.current = performance.now();
        setPrompt(next);
        setFlash(null);
        lockedRef.current = false;
      }, FEEDBACK_MS);
    },
    [finishGame],
  );

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (phaseRef.current !== "playing") return;
      const index = Number(event.key) - 1;
      if (!Number.isInteger(index) || index < 0 || index >= COLORS.length) return;
      event.preventDefault();
      handleAnswer(COLORS[index].key);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [handleAnswer]);

  const isPlaying = phase === "playing";
  const ink = prompt ? colorByKey(prompt.inkKey) : null;
  const word = prompt ? colorByKey(prompt.wordKey) : null;
  const progress = Math.round((answered / ROUNDS) * 100);

  return (
    <div className="flex flex-col items-center px-4">
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        <div className="rounded-xl border border-purple-800 bg-purple-950/60 px-3 py-3">
          <p className="text-xs text-purple-300">문제</p>
          <p className="mt-1 font-mono text-2xl font-black tabular-nums text-purple-300">
            {Math.min(answered + (isPlaying ? 1 : 0), ROUNDS)}
            <span className="ml-1 text-sm font-normal text-purple-300/80">/ {ROUNDS}</span>
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">정답 / 오답</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            <span className="text-green-400">{correctCount}</span>
            <span className="mx-1 text-gray-600">/</span>
            <span className="text-red-400">{wrongCount}</span>
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">내 최고 기록</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {bestMs === null ? "—" : formatSeconds(bestMs)}
            {bestMs !== null && <span className="ml-1 text-sm font-normal text-gray-400">초</span>}
          </p>
        </div>
      </div>

      <div className="mt-4 h-1.5 w-full max-w-md overflow-hidden rounded-full bg-gray-800">
        <div
          className="h-full rounded-full bg-purple-500 transition-all duration-150"
          style={{ width: `${isPlaying ? Math.max(progress, 4) : 0}%` }}
        />
      </div>

      <div
        className={`mt-5 flex h-56 w-full max-w-md flex-col items-center justify-center rounded-3xl border-2 transition-colors duration-150 ${
          flash === "correct"
            ? "border-green-400 bg-green-500/15"
            : flash === "wrong"
              ? "border-red-500 bg-red-500/15"
              : "border-purple-800 bg-gray-900"
        }`}
      >
        {isPlaying && prompt && ink && word ? (
          <>
            <span className="text-sm text-gray-400">글자의 색깔은?</span>
            <span
              className={`mt-2 select-none text-7xl font-black tracking-tight ${ink.textClass}`}
            >
              {word.label}
            </span>
            <span className="mt-4 h-5 text-sm font-bold text-gray-300">
              {flash === "correct" ? "정답!" : flash === "wrong" ? `오답 +1.00초` : "\u00A0"}
            </span>
          </>
        ) : (
          <>
            <span className="text-3xl font-black text-white">색깔 스트룹 테스트</span>
            <span className="mt-2 px-8 text-center text-sm text-gray-400">
              20문제, 글자의 뜻은 무시하고 색만 고르세요
            </span>
            <Button
              onClick={startGame}
              className="mt-6 rounded-full bg-purple-600 px-10 py-3 font-bold text-white transition-colors hover:bg-purple-500"
            >
              시작하기
            </Button>
          </>
        )}
      </div>

      <div className="mt-5 grid w-full max-w-md grid-cols-2 gap-3">
        {COLORS.map((color, index) => (
          <button
            key={color.key}
            type="button"
            disabled={!isPlaying}
            onClick={() => handleAnswer(color.key)}
            className={`flex items-center justify-center gap-2 rounded-2xl border-2 px-4 py-4 text-lg font-bold text-white transition-colors touch-manipulation ${color.borderClass} ${color.bgClass} disabled:opacity-40`}
          >
            <span className={`h-4 w-4 rounded-full ${color.dotClass}`} />
            {color.label}
            <span className="ml-1 text-xs font-normal text-gray-400">{index + 1}</span>
          </button>
        ))}
      </div>

      <Text className="mt-4 text-center text-sm text-gray-400">
        글자 뜻이 아니라 <span className="font-bold text-white">글자가 칠해진 색</span>을 고르세요.
        오답마다 +1.00초가 더해집니다.
      </Text>
      <Text className="mt-1 text-center text-xs text-gray-500">
        PC에서는 숫자 키 1~4로도 고를 수 있어요.
      </Text>
    </div>
  );
};

export default StroopGame;
