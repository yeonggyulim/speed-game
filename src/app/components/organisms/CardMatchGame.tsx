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
  GRID_COLS,
  GRID_ROWS,
  MATCH_POINTS,
  MISMATCH_PEEK_MS,
  PAIR_COUNT,
  createDeck,
  getGrade,
  loadRecords,
  saveRecord,
  scoreBreakdown,
  type Card,
} from "../../lib/cardMatch";

type Phase = "ready" | "countdown" | "playing" | "finished";
type FeedbackKind = "idle" | "match" | "miss";

/** 카운트다운 한 칸당 시간(ms) */
const COUNTDOWN_STEP_MS = 700;
/** 결과 화면으로 넘어가기까지(ms) */
const RESULT_DELAY_MS = 900;
/** 카드를 맞힌 직후 화면에 보여 주는 시간(ms) 뒤 다음 카드를 누를 수 있습니다. */
const MATCH_NEXT_DELAY_MS = 140;

export default function CardMatchGame() {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("ready");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [timeLeftMs, setTimeLeftMs] = useState(GAME_DURATION_SECONDS * 1000);
  const [deck, setDeck] = useState<Card[]>([]);
  const [faceUp, setFaceUp] = useState<number[]>([]);
  const [matchedIds, setMatchedIds] = useState<number[]>([]);
  const [wrongIds, setWrongIds] = useState<number[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [flips, setFlips] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [combo, setCombo] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackKind>("idle");
  const [gainText, setGainText] = useState("");
  const [finalScore, setFinalScore] = useState(0);
  const [finalBonus, setFinalBonus] = useState(0);
  const [cleared, setCleared] = useState(false);
  const [bestScore, setBestScore] = useState<number | null>(null);
  const [cursor, setCursor] = useState(0);
  const [keyboardNav, setKeyboardNav] = useState(false);

  const phaseRef = useRef<Phase>("ready");
  const deckRef = useRef<Card[]>([]);
  const faceUpRef = useRef<number[]>([]);
  const matchedSetRef = useRef<Set<number>>(new Set());
  const lockRef = useRef(false);
  const endAtRef = useRef(0);
  const matchedPairsRef = useRef(0);
  const flipsRef = useRef(0);
  const mistakesRef = useRef(0);
  const comboRef = useRef(0);
  const maxComboRef = useRef(0);
  const cursorRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const records = loadRecords();
    setBestScore(records.length > 0 ? Math.max(...records.map((item) => item.score)) : null);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    };
  }, []);

  const finishGame = useCallback(
    (didClear: boolean) => {
      if (phaseRef.current !== "playing") return;
      phaseRef.current = "finished";
      setPhase("finished");
      setFaceUp([]);
      faceUpRef.current = [];
      setWrongIds([]);
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
      if (unlockTimerRef.current) {
        clearTimeout(unlockTimerRef.current);
        unlockTimerRef.current = null;
      }

      const now = performance.now();
      const remaining = didClear ? Math.max(0, endAtRef.current - now) : 0;
      setTimeLeftMs(remaining);
      const pairs = matchedPairsRef.current;
      const breakdown = scoreBreakdown(pairs, remaining, didClear);
      const clearMs = didClear
        ? Math.round(GAME_DURATION_SECONDS * 1000 - remaining)
        : 0;
      setFinalScore(breakdown.total);
      setFinalBonus(breakdown.timeBonus);
      setCleared(didClear);

      const { isBest } = saveRecord({
        score: breakdown.total,
        matchedPairs: pairs,
        flips: flipsRef.current,
        mistakes: mistakesRef.current,
        cleared: didClear,
        clearMs,
        maxCombo: maxComboRef.current,
        date: new Date().toISOString(),
      });

      const params = new URLSearchParams({
        score: String(breakdown.total),
        pairs: String(pairs),
        flips: String(flipsRef.current),
        wrong: String(mistakesRef.current),
        clear: didClear ? "1" : "0",
        ms: String(clearMs),
        bonus: String(breakdown.timeBonus),
        combo: String(maxComboRef.current),
        new: isBest ? "1" : "0",
      });

      resultTimerRef.current = setTimeout(() => {
        router.push(`/card-match/result?${params.toString()}`);
      }, RESULT_DELAY_MS);
    },
    [router],
  );

  const beginPlay = useCallback(() => {
    const now = performance.now();
    const nextDeck = createDeck();
    deckRef.current = nextDeck;
    setDeck(nextDeck);
    faceUpRef.current = [];
    matchedSetRef.current = new Set();
    lockRef.current = false;
    matchedPairsRef.current = 0;
    flipsRef.current = 0;
    mistakesRef.current = 0;
    comboRef.current = 0;
    maxComboRef.current = 0;
    cursorRef.current = 0;
    endAtRef.current = now + GAME_DURATION_SECONDS * 1000;
    setFaceUp([]);
    setMatchedIds([]);
    setWrongIds([]);
    setMatchedPairs(0);
    setFlips(0);
    setMistakes(0);
    setCombo(0);
    setFeedback("idle");
    setGainText("");
    setFinalScore(0);
    setFinalBonus(0);
    setCleared(false);
    setCursor(0);
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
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

  // 남은 시간 루프
  useEffect(() => {
    if (phase !== "playing") return;

    const tick = () => {
      const now = performance.now();
      const remaining = endAtRef.current - now;
      setTimeLeftMs(Math.max(0, remaining));
      if (remaining <= 0) {
        finishGame(false);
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

  const flipCard = useCallback(
    (index: number) => {
      if (phaseRef.current !== "playing" || lockRef.current) return;
      const card = deckRef.current[index];
      if (!card) return;
      if (matchedSetRef.current.has(card.id)) return;
      if (faceUpRef.current.includes(card.id)) return;

      flipsRef.current += 1;
      setFlips(flipsRef.current);

      if (faceUpRef.current.length === 0) {
        faceUpRef.current = [card.id];
        setFaceUp([card.id]);
        setFeedback("idle");
        setGainText("");
        return;
      }

      const firstId = faceUpRef.current[0];
      const firstCard = deckRef.current.find((item) => item.id === firstId);
      if (!firstCard) return;

      if (firstCard.pairId === card.pairId) {
        // 짝을 맞혔습니다.
        matchedSetRef.current.add(firstId);
        matchedSetRef.current.add(card.id);
        matchedPairsRef.current += 1;
        comboRef.current += 1;
        if (comboRef.current > maxComboRef.current) {
          maxComboRef.current = comboRef.current;
        }
        faceUpRef.current = [];
        setFaceUp([]);
        setMatchedIds(Array.from(matchedSetRef.current));
        setMatchedPairs(matchedPairsRef.current);
        setCombo(comboRef.current);
        setFeedback("match");
        setGainText(`+${MATCH_POINTS}점`);

        if (matchedPairsRef.current >= PAIR_COUNT) {
          finishGame(true);
          return;
        }

        lockRef.current = true;
        unlockTimerRef.current = setTimeout(() => {
          lockRef.current = false;
        }, MATCH_NEXT_DELAY_MS);
        return;
      }

      // 짝이 아니면 잠깐 보여 주고 뒤집어 놓습니다.
      lockRef.current = true;
      faceUpRef.current = [firstId, card.id];
      mistakesRef.current += 1;
      comboRef.current = 0;
      setFaceUp([firstId, card.id]);
      setWrongIds([firstId, card.id]);
      setMistakes(mistakesRef.current);
      setCombo(0);
      setFeedback("miss");
      setGainText("짝이 아니에요");

      unlockTimerRef.current = setTimeout(() => {
        if (phaseRef.current !== "playing") return;
        faceUpRef.current = [];
        lockRef.current = false;
        setFaceUp([]);
        setWrongIds([]);
      }, MISMATCH_PEEK_MS);
    },
    [finishGame],
  );

  const startGame = useCallback(() => {
    if (phaseRef.current === "playing" || phaseRef.current === "countdown") return;
    if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    if (frameRef.current) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    lockRef.current = false;
    faceUpRef.current = [];
    matchedSetRef.current = new Set();
    setDeck([]);
    setFaceUp([]);
    setMatchedIds([]);
    setWrongIds([]);
    setMatchedPairs(0);
    setFlips(0);
    setMistakes(0);
    setCombo(0);
    setFeedback("idle");
    setGainText("");
    setFinalScore(0);
    setFinalBonus(0);
    setCleared(false);
    setTimeLeftMs(GAME_DURATION_SECONDS * 1000);
    setCountdown(COUNTDOWN_SECONDS);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, []);

  const moveCursor = useCallback((deltaRow: number, deltaCol: number) => {
    const current = cursorRef.current;
    const row = Math.floor(current / GRID_COLS);
    const col = current % GRID_COLS;
    const nextRow = (row + deltaRow + GRID_ROWS) % GRID_ROWS;
    const nextCol = (col + deltaCol + GRID_COLS) % GRID_COLS;
    const next = nextRow * GRID_COLS + nextCol;
    cursorRef.current = next;
    setCursor(next);
  }, []);

  // PC: 방향키로 카드 옮기기, 엔터·스페이스로 뒤집기, 시작 화면에서는 스페이스·엔터로 시작
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (phaseRef.current === "playing") {
        if (event.key === "ArrowUp" || event.key === "w" || event.key === "W") {
          event.preventDefault();
          setKeyboardNav(true);
          moveCursor(-1, 0);
          return;
        }
        if (event.key === "ArrowDown" || event.key === "s" || event.key === "S") {
          event.preventDefault();
          setKeyboardNav(true);
          moveCursor(1, 0);
          return;
        }
        if (event.key === "ArrowLeft" || event.key === "a" || event.key === "A") {
          event.preventDefault();
          setKeyboardNav(true);
          moveCursor(0, -1);
          return;
        }
        if (event.key === "ArrowRight" || event.key === "d" || event.key === "D") {
          event.preventDefault();
          setKeyboardNav(true);
          moveCursor(0, 1);
          return;
        }
        if (event.key === "Enter" || event.code === "Space") {
          event.preventDefault();
          setKeyboardNav(true);
          flipCard(cursorRef.current);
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
  }, [flipCard, moveCursor, startGame]);

  const secondsLeft = (timeLeftMs / 1000).toFixed(1);
  const timeRatio = Math.max(0, Math.min(1, timeLeftMs / (GAME_DURATION_SECONDS * 1000)));
  const matchScore = matchedPairs * MATCH_POINTS;
  const projected = scoreBreakdown(matchedPairs, timeLeftMs, true).total;
  const projectedGrade = getGrade(projected);
  const shownScore = phase === "finished" ? finalScore : matchScore;
  const wrongSet = new Set(wrongIds);
  const isBoardVisible = phase === "playing" || phase === "finished";

  return (
    <div className="mx-auto w-full max-w-md px-4">
      <div className="rounded-2xl border border-gray-800 bg-gray-900 p-5">
        {phase === "ready" && (
          <div className="flex flex-col items-center py-4">
            <Badge className="border-cyan-500/40 bg-cyan-500/15 text-cyan-300">
              {GAME_DURATION_SECONDS}초 안에 8쌍 · 카드 짝맞추기
            </Badge>
            <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden="true">
              {["🍎", "🍋", "🍇", "🍓", "🍋", "🍉", "🍎", "🍇"].map((emoji, index) => (
                <span
                  key={index}
                  className={`flex h-11 w-11 items-center justify-center rounded-lg border text-2xl ${
                    index % 3 === 0
                      ? "border-cyan-400/60 bg-cyan-500/10"
                      : "border-gray-700 bg-gray-800"
                  }`}
                >
                  {index % 3 === 0 ? emoji : "?"}
                </span>
              ))}
            </div>
            <Text className="mt-4 text-lg font-bold text-white">
              같은 그림 두 장을 찾아 뒤집으세요!
            </Text>
            <Text className="mt-2 text-center text-sm leading-6 text-gray-400">
              4×4 카드 16장 속에 같은 과일·채소 짝이 8쌍 숨어 있어요.
              <br />
              두 장을 뒤집어 짝이 맞으면 그대로 남고, 다르면 잠깐 보였다가 다시 덮입니다.
              <br />
              8쌍을 모두 맞히면 <span className="font-bold text-cyan-300">남은 시간 보너스</span>
              가 점수에 더해져요.
            </Text>

            {bestScore !== null && bestScore > 0 && (
              <div className="mt-4 rounded-xl border border-gray-800 bg-black/50 px-4 py-2 text-sm text-gray-300">
                내 최고 기록:{" "}
                <span className="font-bold text-yellow-300">{bestScore.toLocaleString()}점</span>
              </div>
            )}

            <Button
              onClick={startGame}
              className="mt-6 w-full rounded-full bg-cyan-400 px-6 py-3.5 text-lg font-bold text-black transition-colors hover:bg-cyan-300"
            >
              카드 짝맞추기 시작
            </Button>
            <Text className="mt-3 text-center text-xs text-gray-500">
              카드를 눌러도 되고, PC에서는 방향키로 옮기고 엔터·스페이스로 뒤집어요
            </Text>
          </div>
        )}

        {phase === "countdown" && (
          <div className="flex flex-col items-center justify-center py-20">
            <Text className="text-sm text-gray-400">카드를 섞는 중</Text>
            <p className="mt-4 font-mono text-7xl font-black text-cyan-300 tabular-nums">
              {Math.max(1, countdown)}
            </p>
            <Text className="mt-4 text-xs text-gray-500">숫자가 사라지면 바로 시작!</Text>
          </div>
        )}

        {isBoardVisible && (
          <div>
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-2">
                <span className="font-mono text-lg font-black tabular-nums text-white">
                  {shownScore.toLocaleString()}
                  <span className="ml-0.5 text-xs font-bold text-gray-400">점</span>
                </span>
                <span className="text-xs font-bold text-cyan-300">
                  {matchedPairs}/{PAIR_COUNT}쌍
                </span>
                {combo >= 2 && (
                  <span className="text-xs font-bold text-amber-300">{combo}연속!</span>
                )}
              </div>
              <span
                className={`font-mono text-lg font-black tabular-nums ${
                  timeLeftMs <= 5000 ? "text-rose-400" : "text-cyan-300"
                }`}
              >
                {secondsLeft}초
              </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-gray-800">
              <div
                className={`h-full transition-all duration-75 ${
                  timeLeftMs <= 5000 ? "bg-rose-500" : "bg-cyan-400"
                }`}
                style={{ width: `${timeRatio * 100}%` }}
              />
            </div>

            <div className="mt-2 flex h-6 items-center justify-between text-xs">
              <span className="text-gray-400">
                실수 <strong className="text-rose-400">{mistakes}</strong>
                <span className="ml-2">
                  뒤집기 <strong className="text-gray-200">{flips}</strong>
                </span>
              </span>
              {gainText && (
                <span
                  className={`font-bold ${
                    feedback === "match"
                      ? "text-emerald-400"
                      : feedback === "miss"
                        ? "text-rose-400"
                        : "text-gray-400"
                  }`}
                >
                  {gainText}
                </span>
              )}
            </div>

            <div className="mt-3 grid grid-cols-4 gap-2">
              {deck.map((card, index) => {
                const isMatched = matchedIds.includes(card.id);
                const isUp = isMatched || faceUp.includes(card.id);
                const isWrong = wrongSet.has(card.id);
                const isCursor = keyboardNav && cursor === index && phase === "playing";
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => {
                      setKeyboardNav(false);
                      flipCard(index);
                    }}
                    disabled={phase !== "playing" || isUp}
                    aria-label={
                      isUp ? `${index + 1}번 카드: ${card.name}` : `${index + 1}번 카드`
                    }
                    className={`flex aspect-square touch-manipulation select-none items-center justify-center rounded-xl border-2 leading-none transition-all duration-150 ${
                      isMatched
                        ? "border-emerald-400 bg-emerald-500/15"
                        : isWrong
                          ? "border-rose-400 bg-rose-500/20"
                          : isUp
                            ? "border-cyan-300 bg-cyan-500/10"
                            : "border-gray-700 bg-gray-800 active:scale-95 active:border-cyan-400 active:bg-gray-700"
                    } ${isCursor ? "ring-2 ring-cyan-300 ring-offset-2 ring-offset-gray-900" : ""}`}
                  >
                    {isUp ? (
                      <span className="text-4xl sm:text-5xl">{card.emoji}</span>
                    ) : (
                      <span className="text-xl font-black text-gray-600">?</span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {phase === "finished" && (
        <Text className="mt-4 text-center text-sm text-gray-400">
          {cleared
            ? `${PAIR_COUNT}쌍 완성! ${finalScore.toLocaleString()}점 — 결과 화면으로 이동합니다…`
            : `${matchedPairs}쌍 맞히기! 결과 화면으로 이동합니다…`}
        </Text>
      )}

      <div className="mt-4 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2">
          <p className="text-xs text-gray-400">
            {phase === "finished" ? "시간 보너스" : "지금 클리어하면"}
          </p>
          <p
            className={`mt-1 text-base font-bold ${
              phase === "ready"
                ? "text-gray-500"
                : phase === "finished"
                  ? "text-cyan-300"
                  : projectedGrade.textClass
            }`}
          >
            {phase === "ready"
              ? "—"
              : phase === "finished"
                ? `+${finalBonus.toLocaleString()}점`
                : `${projectedGrade.grade}등급 · ${projected.toLocaleString()}점`}
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-2">
          <p className="text-xs text-gray-400">맞힌 쌍</p>
          <p className="mt-1 font-mono text-lg font-bold tabular-nums">
            {phase === "ready" ? "—" : `${matchedPairs}/${PAIR_COUNT}쌍`}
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
