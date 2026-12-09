"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@atoms/Button";
import Text from "@atoms/Text";
import {
  COUNTDOWN_SECONDS,
  GAME_SECONDS,
  formatCps,
  getGrade,
  loadRecords,
  nextGradeGoal,
  peakCps,
  saveRecord,
  toCps,
} from "../../lib/tapSpeed";

type Phase = "idle" | "countdown" | "playing" | "finished";

/** 시간이 끝난 뒤 결과 화면으로 넘어가기까지(ms) */
const RESULT_DELAY_MS = 900;
/** 카운트다운 한 칸당 시간(ms) */
const COUNTDOWN_STEP_MS = 700;
/** 화면에 동시에 남겨 두는 터치 이펙트 수 */
const MAX_EFFECTS = 8;
/** 실시간 CPS 게이지가 가득 차는 기준 (초당 터치 수) */
const CPS_GAUGE_MAX = 12;

interface TapEffect {
  id: number;
  x: number;
  y: number;
}

function clampPercent(value: number): number {
  return Math.max(3, Math.min(97, value));
}

const TapSpeedGame: React.FC = () => {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_SECONDS * 1000);
  const [taps, setTaps] = useState(0);
  const [liveCps, setLiveCps] = useState(0);
  const [effects, setEffects] = useState<TapEffect[]>([]);
  const [bestTaps, setBestTaps] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("idle");
  const tapsRef = useRef(0);
  const timestampsRef = useRef<number[]>([]);
  const startAtRef = useRef(0);
  const endAtRef = useRef(0);
  const effectIdRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestTaps(records.length > 0 ? Math.max(...records.map((item) => item.taps)) : null);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    };
  }, []);

  const finishGame = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "finished";
    setPhase("finished");
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    const finalTaps = tapsRef.current;
    const finalCps = toCps(finalTaps, GAME_SECONDS);
    const finalPeak = peakCps(timestampsRef.current);
    setTimeLeftMs(0);
    setLiveCps(finalCps);

    const { isBest } = saveRecord({
      taps: finalTaps,
      cps: finalCps,
      peakCps: finalPeak,
      date: new Date().toISOString(),
    });

    resultTimerRef.current = setTimeout(() => {
      router.push(
        `/tap-speed/result?taps=${finalTaps}&cps=${finalCps}` +
          `&peak=${finalPeak}&new=${isBest ? 1 : 0}`,
      );
    }, RESULT_DELAY_MS);
  }, [router]);

  const beginPlay = useCallback(() => {
    tapsRef.current = 0;
    timestampsRef.current = [];
    effectIdRef.current = 0;
    setTaps(0);
    setLiveCps(0);
    setEffects([]);
    setTimeLeftMs(GAME_SECONDS * 1000);

    phaseRef.current = "playing";
    setPhase("playing");
    startAtRef.current = performance.now();
    endAtRef.current = startAtRef.current + GAME_SECONDS * 1000;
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

  // 남은 시간, 실시간 CPS
  useEffect(() => {
    if (phase !== "playing") return;
    const tick = () => {
      const now = performance.now();
      const left = Math.max(0, endAtRef.current - now);
      setTimeLeftMs(left);
      const elapsed = (now - startAtRef.current) / 1000;
      if (elapsed > 0) setLiveCps(toCps(tapsRef.current, elapsed));
      if (left <= 0) {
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

  const startGame = useCallback(() => {
    if (phaseRef.current === "playing" || phaseRef.current === "countdown") return;
    if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    setCountdown(COUNTDOWN_SECONDS);
    setTaps(0);
    setLiveCps(0);
    setEffects([]);
    setTimeLeftMs(GAME_SECONDS * 1000);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, []);

  const countTap = useCallback((x: number, y: number) => {
    if (phaseRef.current !== "playing") return;
    timestampsRef.current.push(performance.now());
    tapsRef.current += 1;
    setTaps(tapsRef.current);
    effectIdRef.current += 1;
    const id = effectIdRef.current;
    setEffects((previous) => [
      ...previous.slice(-(MAX_EFFECTS - 1)),
      { id, x, y },
    ]);
  }, []);

  const handleFieldDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (phaseRef.current !== "playing") return;
      event.preventDefault();
      const rect = event.currentTarget.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      countTap(clampPercent(x), clampPercent(y));
    },
    [countTap],
  );

  // PC 스페이스바: 누르고 있어도 반복 입력은 세지 않습니다.
  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.code !== "Space" && event.key !== " ") return;
      event.preventDefault();
      if (event.repeat) return;
      if (phaseRef.current === "playing") {
        countTap(50, 50);
        return;
      }
      if (phaseRef.current === "idle") startGame();
    },
    [countTap, startGame],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const secondsLeft = (timeLeftMs / 1000).toFixed(1);
  const timeRatio = Math.max(0, Math.min(1, timeLeftMs / (GAME_SECONDS * 1000)));
  const gaugeRatio = Math.max(0, Math.min(1, liveCps / CPS_GAUGE_MAX));
  const grade = getGrade(taps);
  const nextGoal = nextGradeGoal(taps);

  return (
    <div className="flex w-full flex-col items-center px-4">
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        <div className="rounded-xl border border-orange-800 bg-orange-950/60 px-3 py-3">
          <p className="text-xs text-orange-300">터치</p>
          <p className="mt-1 font-mono text-2xl font-black tabular-nums text-orange-400">{taps}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">초당 터치</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">{formatCps(liveCps)}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">내 최고 터치</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {bestTaps === null ? "—" : bestTaps}
          </p>
        </div>
      </div>

      <div
        onPointerDown={handleFieldDown}
        onContextMenu={(event) => event.preventDefault()}
        className="relative mt-4 h-[360px] w-full max-w-md touch-manipulation select-none overflow-hidden rounded-3xl border-2 border-gray-800 bg-gray-950 transition-[filter] active:brightness-125 sm:h-[400px]"
      >
        {phase === "idle" && (
          <div className="flex h-full flex-col items-center justify-center px-6">
            <span className="text-3xl font-black text-white">10초 광클 챌린지</span>
            <span className="mt-2 text-center text-sm text-gray-400">
              10초 동안 화면을 최대한 많이 두드려 보세요
            </span>
            <Button
              onClick={startGame}
              className="mt-6 rounded-full bg-orange-500 px-10 py-3 font-bold text-white transition-colors hover:bg-orange-400"
            >
              시작하기
            </Button>
            <span className="mt-3 text-xs text-gray-500">PC에서는 스페이스바로도 칠 수 있어요</span>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex h-full flex-col items-center justify-center">
            <span className="text-sm text-gray-400">손가락 준비</span>
            <span className="mt-2 font-mono text-7xl font-black text-orange-400">
              {Math.max(1, countdown)}
            </span>
            <span className="mt-3 text-xs text-gray-500">숫자가 사라지면 바로 시작!</span>
          </div>
        )}

        {phase === "playing" && (
          <>
            <div className="pointer-events-none absolute inset-x-4 top-3">
              <div className="h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-orange-500"
                  style={{ width: `${timeRatio * 100}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-mono text-sm font-bold tabular-nums text-white">
                  {secondsLeft}초
                </span>
                <span className={`text-sm font-bold ${grade.textClass}`}>
                  {taps}회 · {grade.grade}등급
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-amber-400 to-red-500 transition-[width] duration-100"
                    style={{ width: `${gaugeRatio * 100}%` }}
                  />
                </div>
                <span className="font-mono text-xs tabular-nums text-gray-400">
                  {formatCps(liveCps)} CPS
                </span>
              </div>
            </div>

            <div className="flex h-full flex-col items-center justify-center">
              <div className="flex h-56 w-56 flex-col items-center justify-center rounded-full border-4 border-orange-500/40 bg-orange-500/10 shadow-[0_0_60px_rgba(249,115,22,0.25)]">
                <span className="font-mono text-7xl font-black tabular-nums text-white">{taps}</span>
                <span className="mt-1 text-xs tracking-[0.3em] text-orange-300">TAPS</span>
              </div>
              <span className="mt-4 text-xs text-gray-500">화면 어디든 두드리면 카운트!</span>
            </div>

            {effects.map((effect) => (
              <span
                key={effect.id}
                className="pointer-events-none absolute"
                style={{ left: `${effect.x}%`, top: `${effect.y}%` }}
              >
                <span className="animate-tap-ring absolute left-1/2 top-1/2 h-16 w-16 rounded-full border-2 border-orange-400/70" />
                <span className="animate-tap-float absolute left-1/2 top-1/2 text-sm font-black text-orange-300">
                  +1
                </span>
              </span>
            ))}
          </>
        )}

        {phase === "finished" && (
          <div className="flex h-full flex-col items-center justify-center">
            <span className="text-2xl font-black text-white">끝!</span>
            <span className="mt-2 font-mono text-5xl font-black tabular-nums text-orange-400">
              {taps}
              <span className="ml-1 text-xl font-bold">회</span>
            </span>
            <span className="mt-2 text-sm text-gray-400">
              평균 {formatCps(liveCps)} CPS · {grade.grade}등급
            </span>
            <span className="mt-3 text-xs text-gray-500">결과 화면으로 이동합니다…</span>
          </div>
        )}
      </div>

      <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-2">
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2 text-center">
          <p className="text-xs text-gray-400">지금 등급</p>
          <p className={`mt-1 text-lg font-bold ${phase === "idle" ? "text-gray-500" : grade.textClass}`}>
            {phase === "idle" ? "—" : grade.grade}
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2 text-center">
          <p className="text-xs text-gray-400">다음 등급까지</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">
            {phase === "idle"
              ? "—"
              : nextGoal === null
                ? "최고 등급!"
                : `${nextGoal.gap}회`}
          </p>
        </div>
      </div>

      <Text className="mt-4 text-center text-sm text-gray-400">
        10초 동안 <span className="font-bold text-white">화면을 두드린 총 횟수</span>로 등급이 정해져요.
        마우스 클릭도, 두 손가락 동시 터치도 모두 인정!
      </Text>
      <Text className="mt-1 text-center text-xs text-gray-500">
        PC에서는 스페이스바를 연타하세요. 누르고 있어서 자동으로 반복되는 입력은 세지 않아요.
      </Text>
    </div>
  );
};

export default TapSpeedGame;
