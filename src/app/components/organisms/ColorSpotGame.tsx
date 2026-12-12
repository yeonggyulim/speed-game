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
  MISS_PENALTY_SECONDS,
  generateStage,
  getGrade,
  loadRecords,
  saveRecord,
  type ColorStage,
} from "../../lib/colorSpot";

type Phase = "ready" | "countdown" | "playing" | "finished";

export default function ColorSpotGame() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("ready");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_DURATION_SECONDS * 1000);
  const [stageData, setStageData] = useState<ColorStage>(() => generateStage(1));
  const [cleared, setCleared] = useState(0);
  const [misses, setMisses] = useState(0);
  const [bestCleared, setBestCleared] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "hit" | "miss";
    text: string;
  } | null>(null);
  const [wrongIndex, setWrongIndex] = useState<number | null>(null);

  const endTimeRef = useRef(0);
  const stageStartRef = useRef(0);
  const reactionTimesRef = useRef<number[]>([]);
  const clearedRef = useRef(0);
  const missesRef = useRef(0);
  const finishedRef = useRef(false);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const records = loadRecords();
    if (records.length > 0) {
      setBestCleared(Math.max(...records.map((item) => item.cleared)));
    }
    return () => {
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    };
  }, []);

  const finishGame = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPhase("finished");

    const finalCleared = clearedRef.current;
    const finalMisses = missesRef.current;
    const totalAttempts = finalCleared + finalMisses;
    const accuracy =
      totalAttempts > 0 ? Math.round((finalCleared / totalAttempts) * 100) : 0;
    const times = reactionTimesRef.current;
    const avgReactionMs =
      times.length > 0
        ? Math.round(times.reduce((sum, val) => sum + val, 0) / times.length)
        : 0;

    const { isBest } = saveRecord({
      cleared: finalCleared,
      misses: finalMisses,
      accuracy,
      avgReactionMs,
      date: new Date().toISOString(),
    });

    const params = new URLSearchParams({
      cleared: String(finalCleared),
      misses: String(finalMisses),
      accuracy: String(accuracy),
      avg: String(avgReactionMs),
      new: isBest ? "1" : "0",
    });
    router.push(`/color-spot/result?${params.toString()}`);
  }, [router]);

  const startCountdown = () => {
    finishedRef.current = false;
    clearedRef.current = 0;
    missesRef.current = 0;
    reactionTimesRef.current = [];
    setCleared(0);
    setMisses(0);
    setFeedback(null);
    setWrongIndex(null);
    setStageData(generateStage(1));
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
    setCountdown(COUNTDOWN_SECONDS);
    setPhase("countdown");
  };

  useEffect(() => {
    if (phase !== "countdown") return;
    if (countdown <= 0) {
      const now = performance.now();
      endTimeRef.current = now + GAME_DURATION_SECONDS * 1000;
      stageStartRef.current = now;
      setPhase("playing");
      return;
    }
    const timer = setTimeout(() => setCountdown((prev) => prev - 1), 1000);
    return () => clearTimeout(timer);
  }, [phase, countdown]);

  useEffect(() => {
    if (phase !== "playing") return;
    let frameId = 0;

    const tick = () => {
      const remaining = Math.max(0, endTimeRef.current - performance.now());
      setTimeLeftMs(remaining);
      if (remaining <= 0) {
        finishGame();
        return;
      }
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [phase, finishGame]);

  const showTempFeedback = (type: "hit" | "miss", text: string) => {
    setFeedback({ type, text });
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback(null);
      setWrongIndex(null);
    }, 350);
  };

  const handleTileClick = (index: number) => {
    if (phase !== "playing" || finishedRef.current) return;
    const now = performance.now();

    if (index === stageData.oddIndex) {
      const reaction = Math.round(now - stageStartRef.current);
      reactionTimesRef.current.push(reaction);
      const nextCleared = clearedRef.current + 1;
      clearedRef.current = nextCleared;
      setCleared(nextCleared);
      setWrongIndex(null);
      setStageData(generateStage(nextCleared + 1));
      stageStartRef.current = now;
      showTempFeedback("hit", `${nextCleared}단계 통과!`);
    } else {
      const nextMisses = missesRef.current + 1;
      missesRef.current = nextMisses;
      setMisses(nextMisses);
      setWrongIndex(index);
      endTimeRef.current -= MISS_PENALTY_SECONDS * 1000;
      const remaining = Math.max(0, endTimeRef.current - now);
      setTimeLeftMs(remaining);
      showTempFeedback("miss", `오답 -${MISS_PENALTY_SECONDS}초`);
      if (remaining <= 0) {
        finishGame();
      }
    }
  };

  const timeProgress = Math.max(
    0,
    Math.min(100, (timeLeftMs / (GAME_DURATION_SECONDS * 1000)) * 100),
  );
  const currentGrade = getGrade(cleared);

  return (
    <div className="mx-auto w-full max-w-md px-4">
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-6">
        {phase === "ready" && (
          <div className="flex flex-col items-center py-6">
            <Badge className="border-cyan-500/40 bg-cyan-500/15 text-cyan-300">
              {GAME_DURATION_SECONDS}초 타임어택 · 절대 색감
            </Badge>
            <p className="mt-5 text-5xl" aria-hidden="true">
              🎨
            </p>
            <Text className="mt-4 text-lg font-bold text-white">
              혼자 색이 다른 타일 1개를 찾으세요
            </Text>
            <Text className="mt-2 text-sm leading-6 text-gray-400">
              단계가 올라갈수록 격자가 넓어지고 색 차이가 미세해집니다.
              <br />
              틀린 타일을 누르면 남은 시간이{" "}
              <span className="font-bold text-rose-400">
                -{MISS_PENALTY_SECONDS}초
              </span>{" "}
              줄어듭니다.
            </Text>

            {bestCleared !== null && (
              <div className="mt-5 rounded-xl border border-gray-800 bg-black/50 px-4 py-2 text-sm text-gray-300">
                내 최고 기록:{" "}
                <span className="font-bold text-yellow-300">
                  {bestCleared}단계
                </span>
              </div>
            )}

            <Button
              onClick={startCountdown}
              className="mt-6 w-full rounded-full bg-cyan-400 px-6 py-3.5 text-lg font-bold text-black transition-colors hover:bg-cyan-300"
            >
              테스트 시작
            </Button>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex flex-col items-center justify-center py-20">
            <Text className="text-sm text-gray-400">눈을 크게 뜨고 준비하세요!</Text>
            <p className="mt-4 font-mono text-7xl font-black text-cyan-400 tabular-nums">
              {countdown}
            </p>
          </div>
        )}

        {(phase === "playing" || phase === "finished") && (
          <div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="font-bold text-white">
                  {stageData.stage}단계
                </span>
                <span className="rounded-md bg-gray-800 px-2 py-0.5 text-xs text-gray-300">
                  {stageData.gridSize}×{stageData.gridSize}
                </span>
              </div>
              <div className="flex items-center gap-3 font-mono tabular-nums">
                <span className={`text-xs font-bold ${currentGrade.textClass}`}>
                  현재 {currentGrade.grade}
                </span>
                <span
                  className={`text-lg font-black ${
                    timeLeftMs <= 5000 ? "text-rose-400" : "text-cyan-300"
                  }`}
                >
                  {(timeLeftMs / 1000).toFixed(1)}초
                </span>
              </div>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-800">
              <div
                className={`h-full transition-all duration-75 ${
                  timeLeftMs <= 5000 ? "bg-rose-500" : "bg-cyan-400"
                }`}
                style={{ width: `${timeProgress}%` }}
              />
            </div>

            <div className="mt-3 flex h-6 items-center justify-between text-xs">
              <span className="text-gray-400">
                클리어{" "}
                <strong className="text-white">{cleared}</strong> · 오답{" "}
                <strong className="text-rose-400">{misses}</strong>
              </span>
              {feedback && (
                <span
                  className={`font-bold ${
                    feedback.type === "hit"
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }`}
                >
                  {feedback.text}
                </span>
              )}
            </div>

            <div
              className="mt-3 grid aspect-square w-full gap-1.5 rounded-2xl bg-black/60 p-2.5"
              style={{
                gridTemplateColumns: `repeat(${stageData.gridSize}, minmax(0, 1fr))`,
              }}
            >
              {Array.from(
                { length: stageData.gridSize * stageData.gridSize },
                (_, idx) => {
                  const isOdd = idx === stageData.oddIndex;
                  const isWrong = idx === wrongIndex;
                  return (
                    <button
                      key={`${stageData.stage}-${idx}`}
                      type="button"
                      onClick={() => handleTileClick(idx)}
                      aria-label={`${idx + 1}번 타일`}
                      className={`h-full w-full rounded-lg transition-transform active:scale-95 ${
                        isWrong ? "ring-2 ring-rose-500 scale-95" : ""
                      }`}
                      style={{
                        backgroundColor: isOdd
                          ? stageData.oddColor
                          : stageData.baseColor,
                      }}
                    />
                  );
                },
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-6 flex justify-center">
        <Link href="/" className="text-sm text-gray-400 hover:text-white">
          ← 게임 목록으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
