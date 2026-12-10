"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@atoms/Button";
import Text from "@atoms/Text";
import {
  BEAT_MS,
  COUNTDOWN_SECONDS,
  GOOD_MS,
  GREAT_MS,
  HIT_LINE_PERCENT,
  JUDGEMENT_LABEL,
  JUDGEMENT_SCORE,
  JUDGEMENT_TEXT_CLASS,
  LEAD_IN_MS,
  PERFECT_MS,
  TOTAL_BEATS,
  TRAVEL_MS,
  judgeOffset,
  loadRecords,
  saveRecord,
  type Judgement,
  type RhythmBeatRecord,
} from "../../lib/rhythmBeat";

type Phase = "idle" | "countdown" | "playing" | "finished";

/** 카운트다운 한 칸당 시간(ms) */
const COUNTDOWN_STEP_MS = 700;
/** 마지막 박자 판정이 끝난 뒤 결과 화면으로 넘어가기까지(ms) */
const RESULT_DELAY_MS = 900;
const TAIL_PAD_MS = 450;

interface Beat {
  id: number;
  /** 이 박자가 판정선에 닿아야 하는 시각 (performance.now 기준) */
  dueAt: number;
  judgement: Judgement | null;
  clickPlayed: boolean;
}

interface Counts {
  perfect: number;
  great: number;
  good: number;
  miss: number;
}

const EMPTY_COUNTS: Counts = { perfect: 0, great: 0, good: 0, miss: 0 };

type ToneKind = "beat" | "perfect" | "great" | "good" | "miss";

const TONE_PRESETS: Record<
  ToneKind,
  { type: OscillatorType; freq: number; duration: number; volume: number }
> = {
  beat: { type: "triangle", freq: 760, duration: 45, volume: 0.06 },
  perfect: { type: "sine", freq: 1320, duration: 90, volume: 0.12 },
  great: { type: "sine", freq: 1046, duration: 80, volume: 0.1 },
  good: { type: "sine", freq: 784, duration: 80, volume: 0.09 },
  miss: { type: "sawtooth", freq: 180, duration: 120, volume: 0.07 },
};

/** 판정선 주변 밴드 폭(%) — GREAT 판정 범위를 그대로 보여 줍니다. */
const BAND_PERCENT = (GREAT_MS / TRAVEL_MS) * HIT_LINE_PERCENT;

const RhythmBeatGame: React.FC = () => {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [now, setNow] = useState(0);
  const [beats, setBeats] = useState<Beat[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [counts, setCounts] = useState<Counts>(EMPTY_COUNTS);
  const [lastJudge, setLastJudge] = useState<{ id: number; judgement: Judgement } | null>(null);
  const [muted, setMuted] = useState(false);
  const [records, setRecords] = useState<RhythmBeatRecord[]>([]);

  const phaseRef = useRef<Phase>("idle");
  const beatsRef = useRef<Beat[]>([]);
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const countsRef = useRef<Counts>({ ...EMPTY_COUNTS });
  const errorSumRef = useRef(0);
  const hitCountRef = useRef(0);
  const judgeIdRef = useRef(0);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const mutedRef = useRef(false);

  useEffect(() => {
    setRecords(loadRecords());
    return () => {
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
      if (audioRef.current) {
        void audioRef.current.close().catch(() => undefined);
        audioRef.current = null;
      }
    };
  }, []);

  const ensureAudio = useCallback(() => {
    if (typeof window === "undefined") return;
    if (!audioRef.current) {
      const Ctor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return;
      try {
        audioRef.current = new Ctor();
      } catch {
        return;
      }
    }
    if (audioRef.current.state === "suspended") {
      void audioRef.current.resume().catch(() => undefined);
    }
  }, []);

  const playTone = useCallback((kind: ToneKind) => {
    const ctx = audioRef.current;
    if (!ctx || mutedRef.current || ctx.state !== "running") return;
    const preset = TONE_PRESETS[kind];
    try {
      const start = ctx.currentTime;
      const end = start + preset.duration / 1000;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = preset.type;
      osc.frequency.setValueAtTime(preset.freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(preset.volume, start + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(end + 0.02);
    } catch {
      // 소리를 낼 수 없는 환경이면 조용히 넘어갑니다.
    }
  }, []);

  const applyJudgement = useCallback(
    (beat: Beat, judgement: Judgement, errorMs: number) => {
      if (beat.judgement !== null) return;
      beat.judgement = judgement;

      const nextCounts = countsRef.current;
      nextCounts[judgement] += 1;

      if (judgement === "miss") {
        comboRef.current = 0;
      } else {
        scoreRef.current += JUDGEMENT_SCORE[judgement];
        comboRef.current += 1;
        maxComboRef.current = Math.max(maxComboRef.current, comboRef.current);
        errorSumRef.current += Math.abs(errorMs);
        hitCountRef.current += 1;
      }

      setScore(scoreRef.current);
      setCombo(comboRef.current);
      setCounts({ ...nextCounts });
      judgeIdRef.current += 1;
      setLastJudge({ id: judgeIdRef.current, judgement });
      playTone(judgement);
      setBeats([...beatsRef.current]);
    },
    [playTone],
  );

  const finishGame = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    phaseRef.current = "finished";
    setPhase("finished");

    const finalCounts = countsRef.current;
    const avgError =
      hitCountRef.current > 0 ? Math.round(errorSumRef.current / hitCountRef.current) : 0;

    const { isBest } = saveRecord({
      score: scoreRef.current,
      perfect: finalCounts.perfect,
      great: finalCounts.great,
      good: finalCounts.good,
      miss: finalCounts.miss,
      maxCombo: maxComboRef.current,
      avgError,
      date: new Date().toISOString(),
    });

    resultTimerRef.current = setTimeout(() => {
      router.push(
        `/rhythm-beat/result?score=${scoreRef.current}` +
          `&perfect=${finalCounts.perfect}&great=${finalCounts.great}` +
          `&good=${finalCounts.good}&miss=${finalCounts.miss}` +
          `&combo=${maxComboRef.current}&err=${avgError}&new=${isBest ? 1 : 0}`,
      );
    }, RESULT_DELAY_MS);
  }, [router]);

  const beginPlay = useCallback(() => {
    const startAt = performance.now();
    beatsRef.current = Array.from({ length: TOTAL_BEATS }, (_, index) => ({
      id: index,
      dueAt: startAt + LEAD_IN_MS + index * BEAT_MS,
      judgement: null,
      clickPlayed: false,
    }));
    setBeats([...beatsRef.current]);
    setNow(startAt);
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

  // 마커 이동, 박자 소리, 놓친 박자 처리
  useEffect(() => {
    if (phase !== "playing") return;
    let frame = 0;
    const step = () => {
      const time = performance.now();
      setNow(time);

      const list = beatsRef.current;
      for (const beat of list) {
        if (!beat.clickPlayed && time >= beat.dueAt) {
          beat.clickPlayed = true;
          playTone("beat");
        }
        if (beat.judgement === null && time > beat.dueAt + GOOD_MS) {
          applyJudgement(beat, "miss", 0);
        }
      }

      const lastDue = list.length > 0 ? list[list.length - 1].dueAt : time;
      if (time > lastDue + GOOD_MS + TAIL_PAD_MS) {
        finishGame();
        return;
      }
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [phase, applyJudgement, finishGame, playTone]);

  const startGame = useCallback(() => {
    if (phaseRef.current === "playing" || phaseRef.current === "countdown") return;
    if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    ensureAudio();

    scoreRef.current = 0;
    comboRef.current = 0;
    maxComboRef.current = 0;
    countsRef.current = { ...EMPTY_COUNTS };
    errorSumRef.current = 0;
    hitCountRef.current = 0;
    judgeIdRef.current = 0;
    beatsRef.current = [];

    setScore(0);
    setCombo(0);
    setCounts({ ...EMPTY_COUNTS });
    setLastJudge(null);
    setBeats([]);
    setNow(0);
    setCountdown(COUNTDOWN_SECONDS);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, [ensureAudio]);

  const handleTap = useCallback(() => {
    if (phaseRef.current !== "playing") return;
    const time = performance.now();
    let target: Beat | null = null;
    let bestDiff = Number.POSITIVE_INFINITY;
    for (const beat of beatsRef.current) {
      if (beat.judgement !== null) continue;
      const diff = time - beat.dueAt;
      if (Math.abs(diff) < Math.abs(bestDiff)) {
        bestDiff = diff;
        target = beat;
      }
    }
    if (!target) return;
    const result = judgeOffset(bestDiff);
    if (!result) return;
    applyJudgement(target, result.judgement, bestDiff);
  }, [applyJudgement]);

  const handleFieldDown = useCallback(
    (event: React.PointerEvent<HTMLDivElement>) => {
      if (phaseRef.current !== "playing") return;
      event.preventDefault();
      handleTap();
    },
    [handleTap],
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      if (event.code !== "Space" && event.key !== " " && event.key !== "Enter") return;
      event.preventDefault();
      if (event.repeat) return;
      if (phaseRef.current === "playing") {
        handleTap();
        return;
      }
      if (phaseRef.current === "idle") startGame();
    },
    [handleTap, startGame],
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const toggleMute = useCallback(() => {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
    if (!mutedRef.current) {
      ensureAudio();
      playTone("beat");
    }
  }, [ensureAudio, playTone]);

  const judgedCount = counts.perfect + counts.great + counts.good + counts.miss;
  const progressRatio = Math.max(0, Math.min(1, judgedCount / TOTAL_BEATS));
  const bestScore = records.length > 0 ? Math.max(...records.map((item) => item.score)) : null;
  const comboVisible = combo >= 2 && phase === "playing";

  return (
    <div className="flex w-full flex-col items-center px-4">
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        <div className="rounded-xl border border-sky-800 bg-sky-950/60 px-3 py-3">
          <p className="text-xs text-sky-300">점수</p>
          <p className="mt-1 font-mono text-2xl font-black tabular-nums text-sky-400">{score}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">콤보</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">{combo}</p>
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
        className="relative mt-4 h-[360px] w-full max-w-md touch-none select-none overflow-hidden rounded-3xl border-2 border-gray-800 bg-gray-950 sm:h-[400px]"
      >
        <button
          type="button"
          aria-label={muted ? "소리 켜기" : "소리 끄기"}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => {
            event.stopPropagation();
            toggleMute();
          }}
          className="absolute right-3 top-3 z-10 rounded-full border border-gray-700 bg-gray-900/80 px-3 py-1 text-sm text-gray-200 hover:bg-gray-800"
        >
          {muted ? "🔇" : "🔊"}
        </button>

        {phase === "idle" && (
          <div className="flex h-full flex-col items-center justify-center px-6">
            <span className="text-3xl font-black text-white">리듬 박자 챌린지</span>
            <span className="mt-2 text-center text-sm text-gray-400">
              24개의 박자를 판정선에 정확히 맞춰 터치하세요
            </span>
            <Button
              onClick={startGame}
              className="mt-6 rounded-full bg-sky-500 px-10 py-3 font-bold text-white transition-colors hover:bg-sky-400"
            >
              시작하기
            </Button>
            <span className="mt-3 text-center text-xs text-gray-500">
              소리를 켜면 박자 소리가 들려요 · PC에서는 스페이스바
            </span>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex h-full flex-col items-center justify-center">
            <span className="text-sm text-gray-400">박자에 집중</span>
            <span className="mt-2 font-mono text-7xl font-black text-sky-400">
              {Math.max(1, countdown)}
            </span>
            <span className="mt-3 text-xs text-gray-500">첫 박자가 오른쪽에서 시작해요</span>
          </div>
        )}

        {phase === "playing" && (
          <>
            <div className="pointer-events-none absolute inset-x-4 top-12">
              <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-sky-500 transition-[width] duration-150"
                  style={{ width: `${progressRatio * 100}%` }}
                />
              </div>
              <div className="mt-2 flex items-center justify-between text-xs">
                <span className="font-mono tabular-nums text-gray-400">
                  {judgedCount} / {TOTAL_BEATS} 박자
                </span>
                <span className="font-mono tabular-nums text-sky-300">
                  PERFECT {counts.perfect} · MISS {counts.miss}
                </span>
              </div>
            </div>

            {/* 레인 */}
            <div className="pointer-events-none absolute left-2 right-2 top-1/2 h-16 -translate-y-1/2 rounded-full border border-white/10 bg-gradient-to-r from-white/0 via-white/5 to-sky-400/10" />
            {/* 판정 밴드 */}
            <div
              className="pointer-events-none absolute top-1/2 h-24 -translate-y-1/2 rounded-2xl bg-sky-400/10"
              style={{
                left: `${HIT_LINE_PERCENT - BAND_PERCENT}%`,
                width: `${BAND_PERCENT * 2}%`,
              }}
            />
            {/* 판정선 */}
            <div
              className="pointer-events-none absolute top-1/2 h-[108px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.9)]"
              style={{ left: `${HIT_LINE_PERCENT}%` }}
            />
            <span
              className="pointer-events-none absolute top-[28%] -translate-x-1/2 text-[10px] font-bold tracking-[0.25em] text-sky-300"
              style={{ left: `${HIT_LINE_PERCENT}%` }}
            >
              HIT
            </span>

            {/* 박자 마커 */}
            {beats.map((beat) => {
              if (beat.judgement !== null) return null;
              const x = HIT_LINE_PERCENT * (1 - (beat.dueAt - now) / TRAVEL_MS);
              if (x < -10 || x > 112) return null;
              const inZone = Math.abs(beat.dueAt - now) <= PERFECT_MS;
              const nearZone = Math.abs(beat.dueAt - now) <= GREAT_MS;
              return (
                <span
                  key={beat.id}
                  className="pointer-events-none absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${x}%` }}
                >
                  <span
                    className={`block h-11 w-11 rounded-full border-2 ${
                      inZone
                        ? "border-white bg-sky-200 shadow-[0_0_26px_rgba(186,230,253,0.95)]"
                        : nearZone
                          ? "border-white/90 bg-sky-300 shadow-[0_0_20px_rgba(125,211,252,0.7)]"
                          : "border-sky-300/70 bg-sky-500/70 shadow-[0_0_14px_rgba(56,189,248,0.4)]"
                    }`}
                  />
                </span>
              );
            })}

            {comboVisible && (
              <span className="pointer-events-none absolute left-1/2 top-[16%] -translate-x-1/2 font-mono text-lg font-black tabular-nums text-orange-300">
                {combo} COMBO
              </span>
            )}

            {lastJudge && (
              <span
                key={lastJudge.id}
                className={`animate-judge-pop pointer-events-none absolute top-[70%] -translate-x-1/2 whitespace-nowrap text-xl font-black sm:text-2xl ${JUDGEMENT_TEXT_CLASS[lastJudge.judgement]}`}
                style={{ left: `${HIT_LINE_PERCENT}%` }}
              >
                {JUDGEMENT_LABEL[lastJudge.judgement]}
              </span>
            )}

            <span className="pointer-events-none absolute inset-x-0 bottom-4 text-center text-xs text-gray-500">
              마커가 판정선에 닿는 순간 화면을 터치!
            </span>
          </>
        )}

        {phase === "finished" && (
          <div className="flex h-full flex-col items-center justify-center">
            <span className="text-2xl font-black text-white">끝!</span>
            <span className="mt-2 font-mono text-5xl font-black tabular-nums text-sky-400">
              {score}
              <span className="ml-1 text-xl font-bold">점</span>
            </span>
            <span className="mt-2 text-sm text-gray-400">
              PERFECT {counts.perfect} · GREAT {counts.great} · GOOD {counts.good} · MISS{" "}
              {counts.miss}
            </span>
            <span className="mt-3 text-xs text-gray-500">결과 화면으로 이동합니다…</span>
          </div>
        )}
      </div>

      <div className="mt-4 grid w-full max-w-md grid-cols-4 gap-2 text-center">
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-2 py-2">
          <p className="text-xs text-yellow-300">PERFECT</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">{counts.perfect}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-2 py-2">
          <p className="text-xs text-sky-300">GREAT</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">{counts.great}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-2 py-2">
          <p className="text-xs text-green-400">GOOD</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">{counts.good}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-2 py-2">
          <p className="text-xs text-red-400">MISS</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">{counts.miss}</p>
        </div>
      </div>

      <Text className="mt-4 text-center text-sm text-gray-400">
        24개의 박자가 <span className="font-bold text-white">일정한 간격</span>으로 흘러갑니다.
        마커가 판정선에 닿는 순간 터치하면 오차가 작을수록 높은 점수를 받아요.
      </Text>
      <Text className="mt-1 text-center text-xs text-gray-500">
        PERFECT ±45ms · GREAT ±100ms · GOOD ±160ms. 소리를 켜면 박자마다 클릭 소리가 납니다.
      </Text>
    </div>
  );
};

export default RhythmBeatGame;
