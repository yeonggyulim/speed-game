"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@atoms/Button";
import Text from "@atoms/Text";
import NumberTile from "@molecules/NumberTile";
import {
  MISS_PENALTY_MS,
  TOTAL_NUMBERS,
  formatSeconds,
  loadRecords,
  saveRecord,
  shuffleNumbers,
} from "../../lib/numberTouch";

type GameState = "idle" | "playing" | "finished";

const NumberTouchGame: React.FC = () => {
  const router = useRouter();
  const [numbers, setNumbers] = useState<number[]>(() => shuffleNumbers());
  const [state, setState] = useState<GameState>("idle");
  const [nextNumber, setNextNumber] = useState(1);
  const [tappedValues, setTappedValues] = useState<number[]>([]);
  const [misses, setMisses] = useState(0);
  const [wrongValue, setWrongValue] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [bestMs, setBestMs] = useState<number | null>(null);

  const startTimeRef = useRef(0);
  const missesRef = useRef(0);
  const finishedRef = useRef(false);
  const wrongTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestMs(records.length > 0 ? Math.min(...records.map((record) => record.timeMs)) : null);

    return () => {
      if (wrongTimeoutRef.current) clearTimeout(wrongTimeoutRef.current);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  useEffect(() => {
    if (state !== "playing") return;

    const tick = () => {
      setElapsedMs(performance.now() - startTimeRef.current);
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    };
  }, [state]);

  const startGame = useCallback(() => {
    setNumbers(shuffleNumbers());
    setNextNumber(1);
    setTappedValues([]);
    setMisses(0);
    missesRef.current = 0;
    setWrongValue(null);
    setElapsedMs(0);
    finishedRef.current = false;
    startTimeRef.current = performance.now();
    setState("playing");
  }, []);

  const handleTap = useCallback(
    (value: number) => {
      if (state !== "playing" || finishedRef.current) return;
      if (tappedValues.includes(value)) return;

      if (value !== nextNumber) {
        if (wrongTimeoutRef.current) clearTimeout(wrongTimeoutRef.current);
        setWrongValue(value);
        wrongTimeoutRef.current = setTimeout(() => setWrongValue(null), 280);
        missesRef.current += 1;
        setMisses(missesRef.current);
        return;
      }

      setTappedValues((prev) => [...prev, value]);

      if (value === TOTAL_NUMBERS) {
        finishedRef.current = true;
        const rawMs = Math.round(performance.now() - startTimeRef.current);
        const penalty = missesRef.current;
        const totalMs = rawMs + penalty * MISS_PENALTY_MS;

        setState("finished");
        setElapsedMs(rawMs);

        const { records, isBest } = saveRecord({
          timeMs: totalMs,
          rawMs,
          penalty,
          date: new Date().toISOString(),
        });
        setBestMs(Math.min(...records.map((record) => record.timeMs)));

        router.push(
          `/number-touch/result?time=${totalMs}&raw=${rawMs}&penalty=${penalty}&new=${isBest ? 1 : 0}`,
        );
        return;
      }

      setNextNumber(value + 1);
    },
    [state, nextNumber, tappedValues, router],
  );

  const progress = ((nextNumber - 1) / TOTAL_NUMBERS) * 100;
  const penaltyMs = misses * MISS_PENALTY_MS;
  const isBoardVisible = state !== "idle";

  return (
    <div className="flex flex-col items-center px-4">
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        <div className="rounded-xl border border-blue-800 bg-blue-950/60 px-3 py-3">
          <p className="text-xs text-blue-300">다음 숫자</p>
          <p className="mt-1 text-3xl font-black text-blue-400">
            {isBoardVisible ? nextNumber : 1}
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">경과 시간</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {formatSeconds(elapsedMs)}
            <span className="ml-1 text-sm font-normal text-gray-400">초</span>
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">실수</p>
          <p className="mt-1 text-2xl font-bold">
            {misses}
            <span className="ml-1 text-sm font-normal text-gray-400">회</span>
          </p>
        </div>
      </div>

      <div className="mt-3 h-2 w-full max-w-md overflow-hidden rounded-full bg-gray-800">
        <div
          className="h-full rounded-full bg-blue-500 transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <Text className="mt-2 text-sm text-gray-400">
        {bestMs === null
          ? "아직 기록이 없어요. 첫 기록을 세워보세요!"
          : `내 최고 기록 ${formatSeconds(bestMs)}초`}
        {penaltyMs > 0 ? ` · 패널티 +${formatSeconds(penaltyMs)}초` : ""}
      </Text>

      <div className="relative mt-5 w-full max-w-md">
        <div
          className={`grid grid-cols-5 gap-2 sm:gap-3 ${state === "finished" ? "opacity-60" : ""}`}
        >
          {numbers.map((value) => (
            <NumberTile
              key={value}
              value={value}
              tapped={tappedValues.includes(value)}
              wrong={wrongValue === value}
              hidden={!isBoardVisible}
              disabled={state !== "playing"}
              onTap={handleTap}
            />
          ))}
        </div>

        {state === "idle" && (
          <div className="absolute inset-0 flex items-center justify-center rounded-2xl bg-black/80 p-4 backdrop-blur-sm">
            <div className="w-full max-w-xs rounded-2xl border border-gray-700 bg-gray-900 p-5 text-center">
              <p className="text-lg font-bold text-blue-400">1 to 25 스피드 터치</p>
              <ul className="mt-3 space-y-1 text-left text-sm text-gray-300">
                <li>· 1부터 25까지 순서대로 터치</li>
                <li>· 틀린 타일을 누르면 0.5초 패널티</li>
                <li>· 시작 버튼을 누르는 순간 타이머 시작</li>
              </ul>
              <Button
                onClick={startGame}
                className="mt-4 w-full rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition-colors hover:bg-blue-500"
              >
                시작하기
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NumberTouchGame;
