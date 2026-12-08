"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@atoms/Button";
import Text from "@atoms/Text";
import {
  COUNTDOWN_SECONDS,
  GAME_SECONDS,
  comboMultiplier,
  hitPoints,
  loadRecords,
  makeTargetPosition,
  saveRecord,
  targetSizePx,
  type TargetPosition,
} from "../../lib/targetTap";

type Phase = "idle" | "countdown" | "playing" | "finished";

/** 시간이 끝난 뒤 결과 화면으로 넘어가기까지(ms) */
const RESULT_DELAY_MS = 900;
/** 카운트다운 한 칸당 시간(ms) */
const COUNTDOWN_STEP_MS = 700;

const TargetTapGame: React.FC = () => {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_SECONDS * 1000);
  const [target, setTarget] = useState<TargetPosition | null>(null);
  const [targetKey, setTargetKey] = useState(0);
  const [hits, setHits] = useState(0);
  const [misses, setMisses] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [score, setScore] = useState(0);
  const [lastReaction, setLastReaction] = useState<number | null>(null);
  const [lastPoints, setLastPoints] = useState<number | null>(null);
  const [bestScore, setBestScore] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("idle");
  const targetPosRef = useRef<TargetPosition | null>(null);
  const shownAtRef = useRef(0);
  const hitsRef = useRef(0);
  const missesRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const scoreRef = useRef(0);
  const reactionSumRef = useRef(0);
  const endAtRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestScore(records.length > 0 ? Math.max(...records.map((item) => item.score)) : null);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    };
  }, []);

  const spawnTarget = useCallback(() => {
    const next = makeTargetPosition(targetPosRef.current);
    targetPosRef.current = next;
    setTarget(next);
    setTargetKey((value) => value + 1);
    shownAtRef.current = performance.now();
  }, []);

  const finishGame = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "finished";
    setPhase("finished");
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }

    const finalHits = hitsRef.current;
    const finalMisses = missesRef.current;
    const finalScore = scoreRef.current;
    const finalCombo = maxComboRef.current;
    const avgMs = finalHits > 0 ? Math.round(reactionSumRef.current / finalHits) : 0;

    const { isBest } = saveRecord({
      score: finalScore,
      hits: finalHits,
      misses: finalMisses,
      maxCombo: finalCombo,
      avgMs,
      date: new Date().toISOString(),
    });

    resultTimerRef.current = setTimeout(() => {
      router.push(
        `/target-tap/result?score=${finalScore}&hits=${finalHits}&misses=${finalMisses}` +
          `&combo=${finalCombo}&avg=${avgMs}&new=${isBest ? 1 : 0}`,
      );
    }, RESULT_DELAY_MS);
  }, [router]);

  const beginPlay = useCallback(() => {
    hitsRef.current = 0;
    missesRef.current = 0;
    comboRef.current = 0;
    maxComboRef.current = 0;
    scoreRef.current = 0;
    reactionSumRef.current = 0;
    targetPosRef.current = null;
    setHits(0);
    setMisses(0);
    setCombo(0);
    setMaxCombo(0);
    setScore(0);
    setLastReaction(null);
    setLastPoints(null);
    setTimeLeftMs(GAME_SECONDS * 1000);

    phaseRef.current = "playing";
    setPhase("playing");
    spawnTarget();
    endAtRef.current = performance.now() + GAME_SECONDS * 1000;
  }, [spawnTarget]);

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

  // 남은 시간과 진행 막대
  useEffect(() => {
    if (phase !== "playing") return;
    const tick = () => {
      const left = Math.max(0, endAtRef.current - performance.now());
      setTimeLeftMs(left);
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
    setTarget(null);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, []);

  const handleTargetDown = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      event.preventDefault();
      if (phaseRef.current !== "playing") return;

      const reaction = Math.max(0, performance.now() - shownAtRef.current);
      const nextCombo = comboRef.current + 1;
      const points = hitPoints(reaction, nextCombo);

      hitsRef.current += 1;
      comboRef.current = nextCombo;
      scoreRef.current += points;
      reactionSumRef.current += reaction;
      if (nextCombo > maxComboRef.current) maxComboRef.current = nextCombo;

      setHits(hitsRef.current);
      setCombo(nextCombo);
      setMaxCombo(maxComboRef.current);
      setScore(scoreRef.current);
      setLastReaction(reaction);
      setLastPoints(points);

      spawnTarget();
    },
    [spawnTarget],
  );

  const handleFieldDown = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    missesRef.current += 1;
    comboRef.current = 0;
    setMisses(missesRef.current);
    setCombo(0);
    setLastPoints(null);
  }, []);

  const secondsLeft = (timeLeftMs / 1000).toFixed(1);
  const timeRatio = Math.max(0, Math.min(1, timeLeftMs / (GAME_SECONDS * 1000)));
  const size = targetSizePx(hits);
  const multiplier = comboMultiplier(combo);

  return (
    <div className="flex w-full flex-col items-center px-4">
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        <div className="rounded-xl border border-amber-800 bg-amber-950/60 px-3 py-3">
          <p className="text-xs text-amber-300">점수</p>
          <p className="mt-1 font-mono text-2xl font-black tabular-nums text-amber-400">{score}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">명중</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">{hits}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">내 최고 점수</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {bestScore === null ? "—" : bestScore}
          </p>
        </div>
      </div>

      <div
        onPointerDown={handleFieldDown}
        onContextMenu={(event) => event.preventDefault()}
        className="relative mt-4 h-[360px] w-full max-w-md touch-manipulation select-none overflow-hidden rounded-3xl border-2 border-gray-800 bg-gray-950 sm:h-[400px]"
      >
        {phase === "idle" && (
          <div className="flex h-full flex-col items-center justify-center px-6">
            <span className="text-3xl font-black text-white">스피드 타겟 터치</span>
            <span className="mt-2 text-center text-sm text-gray-400">
              20초 동안 나타나는 타겟을 최대한 빠르게 터치하세요
            </span>
            <Button
              onClick={startGame}
              className="mt-6 rounded-full bg-red-500 px-10 py-3 font-bold text-white transition-colors hover:bg-red-400"
            >
              시작하기
            </Button>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex h-full flex-col items-center justify-center">
            <span className="text-sm text-gray-400">준비하세요</span>
            <span className="mt-2 font-mono text-7xl font-black text-red-400">
              {Math.max(1, countdown)}
            </span>
          </div>
        )}

        {phase === "playing" && target && (
          <button
            key={targetKey}
            type="button"
            aria-label="타겟"
            onPointerDown={handleTargetDown}
            style={{
              left: `${target.x}%`,
              top: `${target.y}%`,
              width: size,
              height: size,
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-red-400 to-red-600 shadow-[0_0_24px_rgba(239,68,68,0.45)] ring-4 ring-red-500/25"
          >
            <span className="pointer-events-none absolute inset-0 animate-ping rounded-full bg-red-500/30" />
            <span className="pointer-events-none absolute inset-[26%] rounded-full bg-white/85" />
          </button>
        )}

        {phase === "finished" && (
          <div className="flex h-full flex-col items-center justify-center">
            <span className="text-2xl font-black text-white">끝!</span>
            <span className="mt-2 font-mono text-4xl font-black text-amber-400">{score}점</span>
            <span className="mt-2 text-sm text-gray-400">
              명중 {hits}개 · 최대 콤보 {maxCombo}
            </span>
            <span className="mt-3 text-xs text-gray-500">결과 화면으로 이동합니다…</span>
          </div>
        )}

        {phase === "playing" && (
          <div className="pointer-events-none absolute inset-x-4 top-3">
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-red-500"
                style={{ width: `${timeRatio * 100}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-xs">
              <span className="font-mono text-sm font-bold tabular-nums text-white">
                {secondsLeft}초
              </span>
              <span
                className={`font-bold ${
                  combo >= 10 ? "text-yellow-300" : combo >= 5 ? "text-amber-400" : "text-gray-400"
                }`}
              >
                콤보 {combo}
                {multiplier > 1 && <span className="ml-1">×{multiplier}</span>}
              </span>
            </div>
          </div>
        )}

        {phase === "playing" && lastReaction !== null && lastPoints !== null && (
          <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs text-gray-300">
            {Math.round(lastReaction)}ms · +{lastPoints}점
          </div>
        )}
      </div>

      <div className="mt-4 grid w-full max-w-md grid-cols-2 gap-2">
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2 text-center">
          <p className="text-xs text-gray-400">미스</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">{misses}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2 text-center">
          <p className="text-xs text-gray-400">최대 콤보</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">{maxCombo}</p>
        </div>
      </div>

      <Text className="mt-4 text-center text-sm text-gray-400">
        빨간 타겟을 누르면 <span className="font-bold text-white">100점 + 속도 보너스</span>.
        5콤보부터 ×1.25, 10콤보부터 ×1.5 배율이 붙어요.
      </Text>
      <Text className="mt-1 text-center text-xs text-gray-500">
        빈 곳을 누르면 미스로 콤보가 끊깁니다. 12개·24개를 넘기면 타겟이 작아져요.
      </Text>
    </div>
  );
};

export default TargetTapGame;
