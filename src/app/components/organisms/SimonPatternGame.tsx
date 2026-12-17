"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Badge from "@atoms/Badge";
import Button from "@atoms/Button";
import Link from "@atoms/Link";
import Text from "@atoms/Text";
import {
  COUNTDOWN_SECONDS,
  MAX_SEQUENCE_LENGTH,
  PADS,
  START_SEQUENCE_LENGTH,
  createSequence,
  extendSequence,
  getGrade,
  getInputLimitMs,
  getShowTiming,
  loadRecords,
  padName,
  saveRecord,
} from "../../lib/simonPattern";

type Phase = "ready" | "countdown" | "showing" | "input" | "roundClear" | "finished";
type FailKind = "wrong" | "timeout" | "perfect";

/** 카운트다운 한 칸당 시간(ms) */
const COUNTDOWN_STEP_MS = 700;
/** 결과 화면으로 넘어가기까지(ms) */
const RESULT_DELAY_MS = 1400;
/** 한 라운드를 완성한 뒤 다음 순서를 보여 주기까지(ms) */
const ROUND_CLEAR_MS = 750;
/** 마지막 패드가 꺼진 뒤 입력을 기다리는 여유(ms) */
const SHOW_TAIL_MS = 160;
/** 패드를 누를 때 잠깐 켜져 있는 시간(ms) */
const TAP_FLASH_MS = 180;

const PAD_STYLES: { base: string; lit: string }[] = [
  {
    base: "border-emerald-500/50 bg-emerald-500/10 text-emerald-300",
    lit: "border-emerald-100 bg-emerald-400 text-black shadow-[0_0_36px_rgba(52,211,153,0.85)] scale-105",
  },
  {
    base: "border-rose-500/50 bg-rose-500/10 text-rose-300",
    lit: "border-rose-100 bg-rose-400 text-black shadow-[0_0_36px_rgba(251,113,133,0.85)] scale-105",
  },
  {
    base: "border-amber-500/50 bg-amber-500/10 text-amber-300",
    lit: "border-amber-100 bg-amber-300 text-black shadow-[0_0_36px_rgba(252,211,77,0.85)] scale-105",
  },
  {
    base: "border-sky-500/50 bg-sky-500/10 text-sky-300",
    lit: "border-sky-100 bg-sky-400 text-black shadow-[0_0_36px_rgba(56,189,248,0.85)] scale-105",
  },
];

export default function SimonPatternGame() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("ready");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [sequence, setSequence] = useState<number[]>([]);
  const [showStep, setShowStep] = useState(-1);
  const [inputIndex, setInputIndex] = useState(0);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [wrongPad, setWrongPad] = useState<number | null>(null);
  const [expectedPad, setExpectedPad] = useState<number | null>(null);
  const [timeLeftMs, setTimeLeftMs] = useState(0);
  const [maxLength, setMaxLength] = useState(0);
  const [bestLength, setBestLength] = useState<number | null>(null);
  const [muted, setMuted] = useState(false);
  const [failKind, setFailKind] = useState<FailKind | null>(null);

  const phaseRef = useRef<Phase>("ready");
  const sequenceRef = useRef<number[]>([]);
  const inputIndexRef = useRef(0);
  const maxLengthRef = useRef(0);
  const clearedRoundsRef = useRef(0);
  const correctTapsRef = useRef(0);
  const playStartRef = useRef(0);
  const inputDeadlineRef = useRef(0);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const rafRef = useRef<number | null>(null);
  const tapFlashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const audioRef = useRef<AudioContext | null>(null);
  const mutedRef = useRef(false);

  useEffect(() => {
    const records = loadRecords();
    setBestLength(records.length > 0 ? Math.max(...records.map((item) => item.maxLength)) : null);
    return () => {
      timersRef.current.forEach((timer) => clearTimeout(timer));
      timersRef.current = [];
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      if (tapFlashTimerRef.current) clearTimeout(tapFlashTimerRef.current);
      if (audioRef.current) {
        void audioRef.current.close().catch(() => undefined);
        audioRef.current = null;
      }
    };
  }, []);

  const clearScheduled = useCallback(() => {
    timersRef.current.forEach((timer) => clearTimeout(timer));
    timersRef.current = [];
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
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

  const playPadTone = useCallback((padId: number) => {
    const ctx = audioRef.current;
    if (!ctx || mutedRef.current || ctx.state !== "running") return;
    const pad = PADS.find((item) => item.id === padId);
    if (!pad) return;
    try {
      const start = ctx.currentTime;
      const end = start + 0.17;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(pad.freq, start);
      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.12, start + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, end);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(end + 0.02);
    } catch {
      // 소리를 낼 수 없는 환경이면 조용히 넘어갑니다.
    }
  }, []);

  const toggleMuted = useCallback(() => {
    mutedRef.current = !mutedRef.current;
    setMuted(mutedRef.current);
  }, []);

  const beginInput = useCallback((length: number) => {
    const limit = getInputLimitMs(length);
    inputIndexRef.current = 0;
    setInputIndex(0);
    inputDeadlineRef.current = performance.now() + limit;
    setTimeLeftMs(limit);
    setShowStep(-1);
    setActivePad(null);
    phaseRef.current = "input";
    setPhase("input");
  }, []);

  const finishGame = useCallback(
    (kind: FailKind, tapped: number | null, expected: number | null) => {
      if (phaseRef.current !== "input" && phaseRef.current !== "roundClear") return;
      clearScheduled();
      if (tapFlashTimerRef.current) {
        clearTimeout(tapFlashTimerRef.current);
        tapFlashTimerRef.current = null;
      }
      phaseRef.current = "finished";
      setPhase("finished");
      setFailKind(kind);
      setWrongPad(tapped);
      setExpectedPad(expected);
      setActivePad(null);

      const playMs = Math.max(0, Math.round(performance.now() - playStartRef.current));
      const max = maxLengthRef.current;
      const reachedLength = sequenceRef.current.length;
      const { isBest } = saveRecord({
        maxLength: max,
        reachedLength,
        clearedRounds: clearedRoundsRef.current,
        correctTaps: correctTapsRef.current,
        wrongTaps: kind === "wrong" ? 1 : 0,
        timeout: kind === "timeout",
        perfect: kind === "perfect",
        playMs,
        date: new Date().toISOString(),
      });

      const params = new URLSearchParams({
        max: String(max),
        reached: String(reachedLength),
        rounds: String(clearedRoundsRef.current),
        correct: String(correctTapsRef.current),
        timeout: kind === "timeout" ? "1" : "0",
        perfect: kind === "perfect" ? "1" : "0",
        playms: String(playMs),
        expected: expected === null ? "-1" : String(expected),
        new: isBest && max > 0 ? "1" : "0",
      });

      timersRef.current.push(
        setTimeout(() => {
          router.push(`/simon-pattern/result?${params.toString()}`);
        }, RESULT_DELAY_MS),
      );
    },
    [clearScheduled, router],
  );

  const beginShow = useCallback(
    (seq: number[]) => {
      clearScheduled();
      const { onMs, gapMs } = getShowTiming(seq.length);
      phaseRef.current = "showing";
      setPhase("showing");
      setShowStep(-1);
      setActivePad(null);
      setWrongPad(null);
      setExpectedPad(null);
      setFailKind(null);
      setInputIndex(0);
      inputIndexRef.current = 0;

      const stepMs = onMs + gapMs;
      seq.forEach((pad, index) => {
        timersRef.current.push(
          setTimeout(() => {
            setShowStep(index);
            setActivePad(pad);
            playPadTone(pad);
          }, index * stepMs + 120),
        );
        timersRef.current.push(
          setTimeout(() => {
            setActivePad(null);
          }, index * stepMs + 120 + onMs),
        );
      });
      timersRef.current.push(
        setTimeout(() => {
          beginInput(seq.length);
        }, seq.length * stepMs + 120 + SHOW_TAIL_MS),
      );
    },
    [beginInput, clearScheduled, playPadTone],
  );

  const finishRound = useCallback(
    (length: number) => {
      maxLengthRef.current = Math.max(maxLengthRef.current, length);
      clearedRoundsRef.current += 1;
      setMaxLength(maxLengthRef.current);
      setActivePad(null);

      if (length >= MAX_SEQUENCE_LENGTH) {
        finishGame("perfect", null, null);
        return;
      }

      phaseRef.current = "roundClear";
      setPhase("roundClear");
      timersRef.current.push(
        setTimeout(() => {
          const nextSequence = extendSequence(sequenceRef.current);
          sequenceRef.current = nextSequence;
          setSequence(nextSequence);
          beginShow(nextSequence);
        }, ROUND_CLEAR_MS),
      );
    },
    [beginShow, finishGame],
  );

  const handlePadTap = useCallback(
    (padId: number) => {
      if (phaseRef.current !== "input") return;
      const expected = sequenceRef.current[inputIndexRef.current];
      if (expected === undefined) return;
      ensureAudio();

      if (tapFlashTimerRef.current) clearTimeout(tapFlashTimerRef.current);
      setActivePad(padId);
      tapFlashTimerRef.current = setTimeout(() => {
        setActivePad((current) => (current === padId ? null : current));
      }, TAP_FLASH_MS);
      playPadTone(padId);

      if (padId !== expected) {
        finishGame("wrong", padId, expected);
        return;
      }

      inputIndexRef.current += 1;
      correctTapsRef.current += 1;
      setInputIndex(inputIndexRef.current);

      const length = sequenceRef.current.length;
      if (inputIndexRef.current >= length) {
        finishRound(length);
      }
    },
    [ensureAudio, finishGame, finishRound, playPadTone],
  );

  const startGame = useCallback(() => {
    if (phaseRef.current === "finished") return;
    clearScheduled();
    if (tapFlashTimerRef.current) {
      clearTimeout(tapFlashTimerRef.current);
      tapFlashTimerRef.current = null;
    }
    ensureAudio();
    inputIndexRef.current = 0;
    maxLengthRef.current = 0;
    clearedRoundsRef.current = 0;
    correctTapsRef.current = 0;
    sequenceRef.current = [];
    setSequence([]);
    setShowStep(-1);
    setActivePad(null);
    setWrongPad(null);
    setExpectedPad(null);
    setFailKind(null);
    setInputIndex(0);
    setMaxLength(0);
    setTimeLeftMs(0);
    setCountdown(COUNTDOWN_SECONDS);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, [clearScheduled, ensureAudio]);

  // 3 · 2 · 1 카운트다운 뒤 첫 순서를 보여 줍니다.
  useEffect(() => {
    if (phase !== "countdown") return;
    if (countdown <= 0) {
      const first = createSequence(START_SEQUENCE_LENGTH);
      sequenceRef.current = first;
      setSequence(first);
      playStartRef.current = performance.now();
      beginShow(first);
      return;
    }
    const timer = setTimeout(() => setCountdown((value) => value - 1), COUNTDOWN_STEP_MS);
    return () => clearTimeout(timer);
  }, [phase, countdown, beginShow]);

  // 입력 제한 시간 루프
  useEffect(() => {
    if (phase !== "input") return;

    const tick = () => {
      const remaining = inputDeadlineRef.current - performance.now();
      setTimeLeftMs(Math.max(0, remaining));
      if (remaining <= 0) {
        finishGame("timeout", null, null);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [phase, finishGame]);

  // PC: 1·2·3·4 / Q·W·A·S 로 패드 누르기, 시작 화면에서는 스페이스·엔터로 시작
  useEffect(() => {
    const padFromKey = (key: string): number | null => {
      const lower = key.toLowerCase();
      if (lower === "1" || lower === "q") return 0;
      if (lower === "2" || lower === "w") return 1;
      if (lower === "3" || lower === "a") return 2;
      if (lower === "4" || lower === "s") return 3;
      return null;
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      const padId = padFromKey(event.key);
      if (padId !== null) {
        if (phaseRef.current === "input") {
          event.preventDefault();
          handlePadTap(padId);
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
  }, [handlePadTap, startGame]);

  const currentLength = sequence.length;
  const grade = getGrade(maxLength);
  const isBoardVisible =
    phase === "showing" || phase === "input" || phase === "roundClear" || phase === "finished";
  const inputLimitMs = currentLength > 0 ? getInputLimitMs(currentLength) : 1;
  const timeRatio = Math.max(0, Math.min(1, timeLeftMs / inputLimitMs));
  const showRatio =
    phase === "showing" && currentLength > 0 ? (showStep + 1) / currentLength : 0;
  const secondsLeft = (timeLeftMs / 1000).toFixed(1);

  const finishedMessage =
    failKind === "perfect"
      ? `${MAX_SEQUENCE_LENGTH}개 완주! 최고의 패턴 기억력이에요 🏆`
      : failKind === "timeout"
        ? `시간 초과! ${currentLength}개 순서를 다 누르지 못했어요`
        : expectedPad !== null
          ? `아쉽게 끝! 다음 패드는 ${padName(expectedPad)}이었어요`
          : "아쉽게 끝났어요";

  return (
    <div className="mx-auto w-full max-w-md px-4">
      <div className="mb-2 flex justify-end">
        <button
          type="button"
          onClick={toggleMuted}
          aria-pressed={muted}
          aria-label={muted ? "소리 켜기" : "소리 끄기"}
          className="rounded-full border border-gray-700 bg-gray-900 px-3 py-1 text-xs font-bold text-gray-300 transition-colors hover:bg-gray-800"
        >
          {muted ? "🔇 소리 꺼짐" : "🔊 소리 켜짐"}
        </button>
      </div>

      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        {phase === "ready" && (
          <div className="flex flex-col items-center py-4">
            <Badge className="border-cyan-500/40 bg-cyan-500/15 text-cyan-300">
              {START_SEQUENCE_LENGTH}개부터 시작 · 사이먼 패턴 기억
            </Badge>
            <div className="mt-4 grid grid-cols-2 gap-2" aria-hidden="true">
              {PADS.map((pad, index) => (
                <span
                  key={pad.id}
                  className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 text-sm font-black ${
                    PAD_STYLES[index].base
                  } ${index === 0 ? PAD_STYLES[index].lit : ""}`}
                >
                  {pad.name}
                </span>
              ))}
            </div>
            <Text className="mt-4 text-lg font-bold text-white">
              빛나는 순서를 그대로 따라 누르세요!
            </Text>
            <Text className="mt-2 text-center text-sm leading-6 text-gray-400">
              네 개의 패드가 차례로 켜지며 순서를 보여 줘요. 순서가 끝나면 같은 차례대로{" "}
              <span className="font-bold text-cyan-300">따라 누르기</span>만 하면 됩니다.
              <br />
              한 라운드를 완성할 때마다 순서가 하나씩 길어지고, 틀리거나 입력 제한 시간을
              넘기면 끝나요.
              <br />
              {START_SEQUENCE_LENGTH}개부터 시작해 {MAX_SEQUENCE_LENGTH}개까지 완성해 보세요!
            </Text>

            {bestLength !== null && bestLength > 0 && (
              <div className="mt-4 rounded-xl border border-gray-800 bg-black/50 px-4 py-2 text-sm text-gray-300">
                내 최고 기록:{" "}
                <span className="font-bold text-yellow-300">{bestLength}개</span>
              </div>
            )}

            <Button
              onClick={startGame}
              className="mt-6 w-full rounded-full bg-cyan-400 px-6 py-3.5 text-lg font-bold text-black transition-colors hover:bg-cyan-300"
            >
              패턴 기억 시작
            </Button>
            <Text className="mt-3 text-center text-xs text-gray-500">
              패드를 누르거나 PC에서는 1·2·3·4 / Q·W·A·S 키로 따라 눌러요
            </Text>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex flex-col items-center justify-center py-20">
            <Text className="text-sm text-gray-400">첫 순서를 준비하는 중</Text>
            <p className="mt-4 font-mono text-7xl font-black text-cyan-300 tabular-nums">
              {Math.max(1, countdown)}
            </p>
            <Text className="mt-4 text-xs text-gray-500">숫자가 사라지면 패드를 잘 보세요!</Text>
          </div>
        )}

        {isBoardVisible && (
          <div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="font-mono text-lg font-black tabular-nums text-white">
                  {currentLength}
                  <span className="ml-0.5 text-xs font-bold text-gray-400">개 순서</span>
                </span>
                {phase === "showing" && (
                  <span className="text-xs font-bold text-cyan-300">잘 보고 기억하세요</span>
                )}
                {phase === "input" && (
                  <span className="text-xs font-bold text-emerald-300">따라 누르세요!</span>
                )}
                {phase === "roundClear" && (
                  <span className="text-xs font-bold text-yellow-300">
                    {currentLength}개 완성!
                  </span>
                )}
                {phase === "finished" && (
                  <span className="text-xs font-bold text-rose-300">
                    {failKind === "perfect" ? "완주!" : "도전 종료"}
                  </span>
                )}
              </div>
              {phase === "input" ? (
                <span
                  className={`font-mono text-lg font-black tabular-nums ${
                    timeLeftMs <= 1500 ? "text-rose-400" : "text-emerald-300"
                  }`}
                >
                  {secondsLeft}초
                </span>
              ) : phase === "showing" ? (
                <span className="font-mono text-xs tabular-nums text-gray-400">
                  {Math.max(0, showStep + 1)} / {currentLength}
                </span>
              ) : phase === "roundClear" ? (
                <span className="text-xs font-bold text-gray-400">
                  다음은 {currentLength + 1}개
                </span>
              ) : null}
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-800">
              {phase === "input" && (
                <div
                  className={`h-full transition-all duration-75 ${
                    timeLeftMs <= 1500 ? "bg-rose-500" : "bg-emerald-400"
                  }`}
                  style={{ width: `${timeRatio * 100}%` }}
                />
              )}
              {phase === "showing" && (
                <div
                  className="h-full bg-cyan-400 transition-all duration-150"
                  style={{ width: `${showRatio * 100}%` }}
                />
              )}
              {phase === "roundClear" && <div className="h-full w-full bg-yellow-400" />}
              {phase === "finished" && (
                <div
                  className={`h-full ${
                    failKind === "perfect" ? "w-full bg-yellow-400" : "w-0"
                  }`}
                />
              )}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
              {sequence.map((_, index) => {
                let dotClass = "bg-gray-700";
                if (phase === "showing") {
                  dotClass = index <= showStep ? "bg-cyan-400" : "bg-gray-700";
                } else if (phase === "input") {
                  dotClass =
                    index < inputIndex
                      ? "bg-emerald-400"
                      : index === inputIndex
                        ? "animate-pulse bg-white"
                        : "bg-gray-700";
                } else if (phase === "roundClear") {
                  dotClass = "bg-yellow-400";
                } else if (phase === "finished") {
                  dotClass =
                    index < inputIndex
                      ? "bg-emerald-400"
                      : index === inputIndex && failKind !== "perfect"
                        ? "bg-rose-500"
                        : "bg-gray-700";
                }
                return (
                  <span
                    key={index}
                    aria-hidden="true"
                    className={`h-2.5 w-2.5 rounded-full ${dotClass}`}
                  />
                );
              })}
            </div>

            <div className="mt-4 grid grid-cols-2 gap-3">
              {PADS.map((pad) => {
                const style = PAD_STYLES[pad.id];
                const isLit = activePad === pad.id;
                const isWrong = phase === "finished" && wrongPad === pad.id;
                const isAnswer =
                  phase === "finished" && failKind !== "perfect" && expectedPad === pad.id;
                const interactive = phase === "input";
                return (
                  <button
                    key={pad.id}
                    type="button"
                    onClick={() => handlePadTap(pad.id)}
                    disabled={!interactive}
                    aria-label={`${pad.name} 패드 (키 ${pad.keyLabel})`}
                    className={`flex aspect-square touch-manipulation select-none flex-col items-center justify-center rounded-2xl border-2 font-black transition-all duration-100 ${style.base} ${
                      isLit ? style.lit : ""
                    } ${isWrong ? "ring-4 ring-rose-500" : ""} ${
                      isAnswer ? "ring-4 ring-white" : ""
                    } ${interactive ? "cursor-pointer active:scale-95" : "cursor-default"}`}
                  >
                    <span className="text-2xl sm:text-3xl">{pad.name}</span>
                    <span className="mt-1 text-[10px] font-bold opacity-60">
                      키 {pad.keyLabel}
                    </span>
                  </button>
                );
              })}
            </div>

            {phase === "showing" && (
              <Text className="mt-3 text-center text-xs text-gray-500">
                패드가 켜지는 순서를 기억하세요. 아직 누르지 않아도 돼요.
              </Text>
            )}
            {phase === "input" && (
              <Text className="mt-3 text-center text-xs text-gray-500">
                보여 준 순서대로 차례대로 누르세요. 제한 시간을 넘기면 끝나요.
              </Text>
            )}
            {phase === "roundClear" && (
              <Text className="mt-3 text-center text-xs font-bold text-yellow-300">
                {currentLength}개 순서 완성! 곧 {currentLength + 1}개 순서가 나와요…
              </Text>
            )}
            {phase === "finished" && (
              <Text className="mt-3 text-center text-sm font-bold text-gray-200">
                {finishedMessage}
              </Text>
            )}
          </div>
        )}
      </div>

      {phase === "finished" && (
        <Text className="mt-4 text-center text-sm text-gray-400">
          결과 화면으로 이동합니다…
        </Text>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2">
          <p className="text-xs text-gray-400">완성한 최고 순서</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">
            {phase === "ready" ? "—" : `${maxLength}개`}
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2">
          <p className="text-xs text-gray-400">현재 등급</p>
          <p
            className={`mt-1 text-base font-bold ${
              phase === "ready" || maxLength === 0 ? "text-gray-500" : grade.textClass
            }`}
          >
            {phase === "ready" || maxLength === 0 ? "—" : `${grade.grade}등급`}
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
