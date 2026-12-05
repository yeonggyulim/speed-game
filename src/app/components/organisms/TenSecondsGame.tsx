"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@atoms/Button";
import Text from "@atoms/Text";
import {
  ROUNDS,
  TARGET_MS,
  deltaLabel,
  formatDelta,
  formatTotal,
  loadRecords,
  saveRecord,
} from "../../lib/tenSeconds";

type Phase = "idle" | "running" | "round-end" | "finished";

const TenSecondsGame: React.FC = () => {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [errors, setErrors] = useState<number[]>([]);
  const [lastError, setLastError] = useState(0);
  const [bestTotalMs, setBestTotalMs] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("idle");
  const errorsRef = useRef<number[]>([]);
  const startRef = useRef(0);
  const actionRef = useRef<() => void>(() => {});

  useEffect(() => {
    const records = loadRecords();
    setBestTotalMs(records.length > 0 ? Math.min(...records.map((record) => record.totalErrorMs)) : null);
  }, []);

  const goPhase = useCallback((next: Phase) => {
    phaseRef.current = next;
    setPhase(next);
  }, []);

  const startRound = useCallback(() => {
    setLastError(0);
    startRef.current = performance.now();
    goPhase("running");
  }, [goPhase]);

  const stopRound = useCallback(() => {
    const elapsed = performance.now() - startRef.current;
    const error = Math.round(elapsed - TARGET_MS);
    const nextErrors = [...errorsRef.current, error];
    errorsRef.current = nextErrors;
    setErrors(nextErrors);
    setLastError(error);
    goPhase(nextErrors.length >= ROUNDS ? "finished" : "round-end");
  }, [goPhase]);

  const finishGame = useCallback(() => {
    const finalErrors = errorsRef.current;
    const totalErrorMs = finalErrors.reduce((sum, error) => sum + Math.abs(error), 0);
    const { records, isBest } = saveRecord({
      totalErrorMs,
      errors: finalErrors,
      date: new Date().toISOString(),
    });
    setBestTotalMs(Math.min(...records.map((record) => record.totalErrorMs)));
    router.push(
      `/ten-seconds/result?total=${totalErrorMs}&errors=${finalErrors.join(",")}&new=${isBest ? 1 : 0}`,
    );
  }, [router]);

  const handlePrimary = useCallback(() => {
    if (phaseRef.current === "running") {
      stopRound();
      return;
    }
    if (phaseRef.current === "finished") {
      finishGame();
      return;
    }
    startRound();
  }, [finishGame, startRound, stopRound]);

  actionRef.current = handlePrimary;

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code !== "Space" && event.key !== " ") return;
      event.preventDefault();
      actionRef.current();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isRunning = phase === "running";
  const showDelta = phase === "round-end" || phase === "finished";
  const deltaColor =
    lastError > 0 ? "text-red-400" : lastError < 0 ? "text-blue-400" : "text-green-400";
  const nextRound = Math.min(errors.length + 1, ROUNDS);

  const circleClass = isRunning
    ? "border-blue-400 bg-blue-600 shadow-[0_0_60px_rgba(37,99,235,0.55)] active:bg-blue-500"
    : showDelta
      ? "border-gray-700 bg-gray-900"
      : "border-blue-700 bg-gray-800 hover:bg-gray-700 active:bg-gray-600";

  return (
    <div className="flex flex-col items-center px-4">
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        <div className="rounded-xl border border-blue-800 bg-blue-950/60 px-3 py-3">
          <p className="text-xs text-blue-300">목표 시간</p>
          <p className="mt-1 font-mono text-2xl font-black tabular-nums text-blue-400">
            {formatTotal(TARGET_MS)}
            <span className="ml-1 text-sm font-normal">초</span>
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">도전 회차</p>
          <p className="mt-1 text-2xl font-bold">
            {isRunning ? errors.length + 1 : Math.max(errors.length, 1)}
            <span className="ml-1 text-sm font-normal text-gray-400">/ {ROUNDS}</span>
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">내 최고 총오차</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {bestTotalMs === null ? "—" : formatTotal(bestTotalMs)}
            {bestTotalMs !== null && <span className="ml-1 text-sm font-normal text-gray-400">초</span>}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {Array.from({ length: ROUNDS }, (_, index) => {
          const done = index < errors.length;
          const active = isRunning && index === errors.length;
          return (
            <span
              key={index}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                done ? "bg-blue-500" : active ? "bg-blue-300 animate-pulse" : "bg-gray-700"
              }`}
            />
          );
        })}
      </div>

      <button
        type="button"
        aria-label={
          isRunning ? "10초를 멈추기" : showDelta ? "이번 회차 결과" : "10초 감각 테스트 시작하기"
        }
        onClick={isRunning || !showDelta ? handlePrimary : undefined}
        disabled={showDelta}
        className={`mt-5 flex h-60 w-60 flex-col items-center justify-center rounded-full border-4 text-center transition-all duration-200 touch-manipulation ${circleClass} ${
          isRunning ? "cursor-pointer" : showDelta ? "cursor-default" : "cursor-pointer"
        }`}
      >
        {isRunning ? (
          <>
            <span className="text-4xl font-black tracking-widest text-white">STOP</span>
            <span className="mt-2 px-6 text-sm text-blue-100">
              느껴지는 순간에 터치하세요
            </span>
          </>
        ) : showDelta ? (
          <>
            <span className="text-sm text-gray-400">{errors.length}회차 오차</span>
            <span className={`mt-1 font-mono text-5xl font-black tabular-nums ${deltaColor}`}>
              {formatDelta(lastError)}
            </span>
            <span className="mt-2 text-sm text-gray-300">{deltaLabel(lastError)} 멈췄어요</span>
          </>
        ) : (
          <>
            <span className="text-3xl font-black text-white">시작하기</span>
            <span className="mt-2 px-8 text-sm text-gray-300">
              10.00초 뒤에 멈추세요
            </span>
          </>
        )}
      </button>

      <div className="mt-5 flex w-full max-w-md flex-col gap-3">
        {phase === "round-end" && (
          <Button
            onClick={startRound}
            className="w-full rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition-colors hover:bg-blue-500"
          >
            {nextRound}회차 도전
          </Button>
        )}
        {phase === "finished" && (
          <Button
            onClick={finishGame}
            className="w-full rounded-full bg-yellow-500 px-6 py-3 font-bold text-black transition-colors hover:bg-yellow-400"
          >
            결과 보기
          </Button>
        )}
      </div>

      <Text className="mt-4 text-center text-sm text-gray-400">
        {bestTotalMs === null
          ? "아직 기록이 없어요. 첫 기록을 세워보세요!"
          : `내 최고 총오차 ${formatTotal(bestTotalMs)}초 · 3회 오차를 더한 값이에요`}
      </Text>
      <Text className="mt-1 text-center text-xs text-gray-500">
        PC에서는 스페이스바로 시작·정지할 수 있어요.
      </Text>
    </div>
  );
};

export default TenSecondsGame;
