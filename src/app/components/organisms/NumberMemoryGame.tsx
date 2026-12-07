"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@atoms/Button";
import Text from "@atoms/Text";
import {
  START_DIGITS,
  loadRecords,
  makeDigits,
  saveRecord,
  showDurationMs,
} from "../../lib/numberMemory";

type Phase = "idle" | "showing" | "input" | "correct" | "wrong";

/** 정답을 맞힌 뒤 다음 자릿수로 넘어가기 전 잠깐 쉬는 시간(ms) */
const CORRECT_PAUSE_MS = 800;
/** 틀렸을 때 정답을 보여 주고 결과 화면으로 넘어가기까지(ms) */
const REVEAL_MS = 1700;

const KEYPAD = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];

const NumberMemoryGame: React.FC = () => {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [levelDigits, setLevelDigits] = useState(START_DIGITS);
  const [target, setTarget] = useState("");
  const [typed, setTyped] = useState("");
  const [passed, setPassed] = useState(0);
  const [bestDigits, setBestDigits] = useState<number | null>(null);
  const [progress, setProgress] = useState(0);
  const [round, setRound] = useState(0);

  const phaseRef = useRef<Phase>("idle");
  const levelRef = useRef(START_DIGITS);
  const targetRef = useRef("");
  const typedRef = useRef("");
  const bestPassedRef = useRef(0);
  const passedRef = useRef(0);
  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pauseTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestDigits(records.length > 0 ? Math.max(...records.map((item) => item.bestDigits)) : null);
    return () => {
      if (showTimerRef.current) clearTimeout(showTimerRef.current);
      if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    };
  }, []);

  // 숫자가 보이는 동안 줄어드는 시간 막대
  useEffect(() => {
    if (phase !== "showing") return;
    const total = showDurationMs(levelRef.current);
    const startedAt = performance.now();
    let frame = 0;
    setProgress(100);
    const tick = () => {
      const left = Math.max(0, 1 - (performance.now() - startedAt) / total);
      setProgress(left * 100);
      if (left > 0) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase, round]);

  const beginRound = useCallback(() => {
    const length = levelRef.current;
    const nextTarget = makeDigits(length);
    targetRef.current = nextTarget;
    typedRef.current = "";
    setTarget(nextTarget);
    setTyped("");
    setRound((value) => value + 1);
    phaseRef.current = "showing";
    setPhase("showing");
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    showTimerRef.current = setTimeout(() => {
      phaseRef.current = "input";
      setPhase("input");
    }, showDurationMs(length));
  }, []);

  const startGame = useCallback(() => {
    if (showTimerRef.current) clearTimeout(showTimerRef.current);
    if (pauseTimerRef.current) clearTimeout(pauseTimerRef.current);
    levelRef.current = START_DIGITS;
    bestPassedRef.current = 0;
    passedRef.current = 0;
    setLevelDigits(START_DIGITS);
    setPassed(0);
    beginRound();
  }, [beginRound]);

  const pressDigit = useCallback((digit: string) => {
    if (phaseRef.current !== "input") return;
    if (typedRef.current.length >= targetRef.current.length) return;
    const next = typedRef.current + digit;
    typedRef.current = next;
    setTyped(next);
  }, []);

  const pressBackspace = useCallback(() => {
    if (phaseRef.current !== "input") return;
    const next = typedRef.current.slice(0, -1);
    typedRef.current = next;
    setTyped(next);
  }, []);

  const submit = useCallback(() => {
    if (phaseRef.current !== "input") return;
    if (typedRef.current.length !== targetRef.current.length) return;

    if (typedRef.current === targetRef.current) {
      bestPassedRef.current = levelRef.current;
      passedRef.current += 1;
      setPassed(passedRef.current);
      phaseRef.current = "correct";
      setPhase("correct");
      pauseTimerRef.current = setTimeout(() => {
        levelRef.current += 1;
        setLevelDigits(levelRef.current);
        beginRound();
      }, CORRECT_PAUSE_MS);
      return;
    }

    const finalBest = bestPassedRef.current;
    const attempted = levelRef.current;
    const finalRounds = passedRef.current;
    phaseRef.current = "wrong";
    setPhase("wrong");

    const { records, isBest } = saveRecord({
      bestDigits: finalBest,
      attemptedDigits: attempted,
      rounds: finalRounds,
      date: new Date().toISOString(),
    });
    setBestDigits(Math.max(...records.map((item) => item.bestDigits)));

    pauseTimerRef.current = setTimeout(() => {
      router.push(
        `/number-memory/result?best=${finalBest}&attempted=${attempted}&rounds=${finalRounds}&new=${
          isBest && finalBest > 0 ? 1 : 0
        }`,
      );
    }, REVEAL_MS);
  }, [beginRound, router]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Enter") {
        if (phaseRef.current === "idle") startGame();
        else if (phaseRef.current === "input") submit();
        return;
      }
      if (event.key === "Backspace") {
        event.preventDefault();
        pressBackspace();
        return;
      }
      if (/^[0-9]$/.test(event.key)) {
        event.preventDefault();
        pressDigit(event.key);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pressBackspace, pressDigit, startGame, submit]);

  const isShowing = phase === "showing";
  const isInput = phase === "input";
  const keypadEnabled = isInput;
  const digitBoxCount = target.length;
  const showSize =
    target.length > 10
      ? "text-3xl"
      : target.length > 8
        ? "text-4xl"
        : target.length > 6
          ? "text-5xl"
          : "text-6xl";
  const boxTextSize = digitBoxCount > 8 ? "text-xl" : "text-2xl";

  const panelBorder =
    phase === "correct"
      ? "border-green-400 bg-green-500/10"
      : phase === "wrong"
        ? "border-red-500 bg-red-500/10"
        : "border-amber-700/80 bg-gray-900";

  return (
    <div className="flex flex-col items-center px-4">
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        <div className="rounded-xl border border-amber-800 bg-amber-950/60 px-3 py-3">
          <p className="text-xs text-amber-300">도전 자릿수</p>
          <p className="mt-1 font-mono text-2xl font-black tabular-nums text-amber-400">
            {levelDigits}
            <span className="ml-1 text-sm font-normal text-amber-300/80">자리</span>
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">성공 라운드</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">{passed}</p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">내 최고 기록</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {bestDigits === null || bestDigits === 0 ? "—" : bestDigits}
            {bestDigits !== null && bestDigits > 0 && (
              <span className="ml-1 text-sm font-normal text-gray-400">자리</span>
            )}
          </p>
        </div>
      </div>

      <div
        className={`mt-4 flex w-full max-w-md flex-col items-center justify-center rounded-3xl border-2 px-4 py-6 transition-colors duration-150 ${panelBorder}`}
      >
        <div className="flex h-40 w-full flex-col items-center justify-center">
          {phase === "idle" && (
            <>
              <span className="text-3xl font-black text-white">순간 숫자 암기</span>
              <span className="mt-2 px-6 text-center text-sm text-gray-400">
                3자리부터 시작해 잠깐 보이는 숫자를 기억하세요
              </span>
              <Button
                onClick={startGame}
                className="mt-6 rounded-full bg-amber-500 px-10 py-3 font-bold text-black transition-colors hover:bg-amber-400"
              >
                시작하기
              </Button>
            </>
          )}

          {isShowing && (
            <>
              <span className="text-sm text-amber-300">이 숫자를 외우세요</span>
              <span
                className={`mt-3 select-none break-all px-2 text-center font-mono font-black tracking-[0.18em] text-white ${showSize}`}
              >
                {target}
              </span>
              <div className="mt-6 h-1.5 w-40 overflow-hidden rounded-full bg-gray-800">
                <div
                  className="h-full rounded-full bg-amber-400"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </>
          )}

          {isInput && (
            <>
              <span className="text-sm text-gray-400">방금 본 숫자를 입력하세요</span>
              <div className="mt-4 flex w-full justify-center gap-1.5">
                {Array.from({ length: digitBoxCount }, (_, index) => (
                  <span
                    key={index}
                    className={`flex h-14 max-w-10 flex-1 items-center justify-center rounded-xl border font-mono font-black tabular-nums ${boxTextSize} ${
                      index < typed.length
                        ? "border-amber-400 bg-amber-500/10 text-white"
                        : "border-gray-700 bg-gray-950 text-gray-700"
                    }`}
                  >
                    {typed[index] ?? ""}
                  </span>
                ))}
              </div>
              <span className="mt-4 h-5 text-sm font-bold text-gray-500">
                {typed.length === digitBoxCount ? "확인을 눌러 제출하세요" : `${digitBoxCount - typed.length}자리 남음`}
              </span>
            </>
          )}

          {phase === "correct" && (
            <>
              <span className="text-2xl font-black text-green-400">정답!</span>
              <span className="mt-2 font-mono text-5xl font-black tracking-[0.18em] text-white">
                {target}
              </span>
              <span className="mt-3 text-sm text-green-300">
                다음은 {levelDigits + 1}자리예요
              </span>
            </>
          )}

          {phase === "wrong" && (
            <>
              <span className="text-2xl font-black text-red-400">아쉬워요</span>
              <span className="mt-2 text-sm text-gray-300">
                정답 <span className="font-mono font-black tracking-widest text-white">{target}</span>
              </span>
              <span className="mt-1 text-sm text-gray-400">
                내 답{" "}
                <span className="font-mono font-bold tracking-widest text-red-300">
                  {typed || "—"}
                </span>
              </span>
              <span className="mt-3 text-xs text-gray-500">결과 화면으로 이동합니다…</span>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 grid w-full max-w-xs grid-cols-3 gap-2">
        {KEYPAD.map((digit) => (
          <button
            key={digit}
            type="button"
            disabled={!keypadEnabled}
            onClick={() => pressDigit(digit)}
            className={`rounded-xl border py-3 font-mono text-xl font-black transition-colors touch-manipulation ${
              keypadEnabled
                ? "border-gray-700 bg-gray-900 text-white hover:bg-gray-800 active:bg-gray-700"
                : "border-gray-800 bg-gray-950 text-gray-600"
            }`}
          >
            {digit}
          </button>
        ))}
        <button
          type="button"
          disabled={!keypadEnabled}
          onClick={pressBackspace}
          aria-label="한 자리 지우기"
          className={`rounded-xl border py-3 text-lg font-bold transition-colors touch-manipulation ${
            keypadEnabled
              ? "border-gray-700 bg-gray-900 text-gray-300 hover:bg-gray-800 active:bg-gray-700"
              : "border-gray-800 bg-gray-950 text-gray-600"
          }`}
        >
          ←
        </button>
        <button
          type="button"
          disabled={!keypadEnabled}
          onClick={() => pressDigit("0")}
          className={`rounded-xl border py-3 font-mono text-xl font-black transition-colors touch-manipulation ${
            keypadEnabled
              ? "border-gray-700 bg-gray-900 text-white hover:bg-gray-800 active:bg-gray-700"
              : "border-gray-800 bg-gray-950 text-gray-600"
          }`}
        >
          0
        </button>
        <Button
          onClick={submit}
          className={`rounded-xl border py-3 font-bold transition-colors touch-manipulation ${
            keypadEnabled && typed.length === digitBoxCount
              ? "border-amber-300 bg-amber-500 text-black hover:bg-amber-400"
              : "border-gray-800 bg-gray-950 text-gray-600"
          }`}
        >
          확인
        </Button>
      </div>

      <Text className="mt-4 text-center text-sm text-gray-400">
        숫자는 <span className="font-bold text-white">1.2~1.8초</span>만 보입니다. 외운 뒤 키패드로
        입력하고, 틀리면 바로 끝나요.
      </Text>
      <Text className="mt-1 text-center text-xs text-gray-500">
        PC에서는 숫자 키 · Backspace · Enter로도 입력할 수 있어요.
      </Text>

    </div>
  );
};

export default NumberMemoryGame;
