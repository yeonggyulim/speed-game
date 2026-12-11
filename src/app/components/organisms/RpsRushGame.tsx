"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@atoms/Button";
import Text from "@atoms/Text";
import {
  COUNTDOWN_SECONDS,
  DIRECTIVE_CONFIG,
  HAND_CONFIG,
  PENALTY_SECONDS,
  TOTAL_QUESTIONS,
  formatSeconds,
  generateQuestions,
  getCorrectHand,
  loadRecords,
  saveRecord,
  type Hand,
  type Question,
} from "../../lib/rpsRush";

type Phase = "idle" | "countdown" | "playing" | "finished";

const COUNTDOWN_STEP_MS = 700;
const RESULT_DELAY_MS = 600;

const HAND_OPTIONS: Hand[] = ["scissors", "rock", "paper"];

const RpsRushGame: React.FC = () => {
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [countdown, setCountdown] = useState(COUNTDOWN_SECONDS);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [bestSeconds, setBestSeconds] = useState<number | null>(null);

  const phaseRef = useRef<Phase>("idle");
  const startAtRef = useRef(0);
  const frameRef = useRef<number | null>(null);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const feedbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wrongCountRef = useRef(0);
  const currentIndexRef = useRef(0);
  const questionsRef = useRef<Question[]>([]);

  useEffect(() => {
    const records = loadRecords();
    setBestSeconds(
      records.length > 0
        ? Math.min(...records.map((item) => item.totalSeconds))
        : null,
    );
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);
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

    const rawMs = Math.max(0, performance.now() - startAtRef.current);
    const rawSeconds = Math.round((rawMs / 1000) * 100) / 100;
    const finalWrongs = wrongCountRef.current;
    const penalty = Math.round(finalWrongs * PENALTY_SECONDS * 100) / 100;
    const totalSeconds = Math.round((rawSeconds + penalty) * 100) / 100;
    const correctCount = TOTAL_QUESTIONS - finalWrongs;

    const { isBest } = saveRecord({
      totalSeconds,
      rawSeconds,
      correctCount,
      wrongCount: finalWrongs,
      penaltySeconds: penalty,
      date: new Date().toISOString(),
    });

    resultTimerRef.current = setTimeout(() => {
      router.push(
        `/rps-rush/result?total=${totalSeconds}&raw=${rawSeconds}&wrong=${finalWrongs}` +
          `&penalty=${penalty}&new=${isBest ? 1 : 0}`,
      );
    }, RESULT_DELAY_MS);
  }, [router]);

  const beginPlay = useCallback(() => {
    const newQuestions = generateQuestions(TOTAL_QUESTIONS);
    questionsRef.current = newQuestions;
    setQuestions(newQuestions);
    currentIndexRef.current = 0;
    setCurrentIndex(0);
    wrongCountRef.current = 0;
    setWrongCount(0);
    setFeedback(null);
    setElapsedMs(0);

    phaseRef.current = "playing";
    setPhase("playing");
    startAtRef.current = performance.now();
  }, []);

  // 3 · 2 · 1 카운트다운
  useEffect(() => {
    if (phase !== "countdown") return;
    if (countdown <= 0) {
      beginPlay();
      return;
    }
    const timer = setTimeout(() => setCountdown((v) => v - 1), COUNTDOWN_STEP_MS);
    return () => clearTimeout(timer);
  }, [phase, countdown, beginPlay]);

  // 플레이 중 경과 시간 타이머
  useEffect(() => {
    if (phase !== "playing") return;
    const tick = () => {
      setElapsedMs(performance.now() - startAtRef.current);
      frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
        frameRef.current = null;
      }
    };
  }, [phase]);

  const startGame = useCallback(() => {
    if (phaseRef.current === "playing" || phaseRef.current === "countdown") return;
    if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
    setCountdown(COUNTDOWN_SECONDS);
    phaseRef.current = "countdown";
    setPhase("countdown");
  }, []);

  const handleSelectHand = useCallback(
    (chosenHand: Hand) => {
      if (phaseRef.current !== "playing") return;
      const currentQ = questionsRef.current[currentIndexRef.current];
      if (!currentQ) return;

      const correct = getCorrectHand(currentQ.opponentHand, currentQ.directive);
      const isCorrect = chosenHand === correct;

      if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current);

      if (isCorrect) {
        setFeedback("correct");
      } else {
        wrongCountRef.current += 1;
        setWrongCount(wrongCountRef.current);
        setFeedback("wrong");
      }

      feedbackTimerRef.current = setTimeout(() => {
        setFeedback(null);
      }, 250);

      const nextIndex = currentIndexRef.current + 1;
      currentIndexRef.current = nextIndex;
      setCurrentIndex(nextIndex);

      if (nextIndex >= TOTAL_QUESTIONS) {
        finishGame();
      }
    },
    [finishGame],
  );

  // PC 키보드 단축키: 1(가위), 2(바위), 3(보) 또는 Q, W, E / 좌, 상, 우
  useEffect(() => {
    if (phase !== "playing") return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.repeat) return;
      if (event.key === "1" || event.key === "q" || event.key === "Q" || event.key === "ArrowLeft") {
        event.preventDefault();
        handleSelectHand("scissors");
      } else if (event.key === "2" || event.key === "w" || event.key === "W" || event.key === "ArrowUp") {
        event.preventDefault();
        handleSelectHand("rock");
      } else if (event.key === "3" || event.key === "e" || event.key === "E" || event.key === "ArrowRight") {
        event.preventDefault();
        handleSelectHand("paper");
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [phase, handleSelectHand]);

  const currentQ = questions[currentIndex];
  const directiveConfig = currentQ ? DIRECTIVE_CONFIG[currentQ.directive] : null;
  const opponentConfig = currentQ ? HAND_CONFIG[currentQ.opponentHand] : null;

  const currentTotalSeconds =
    Math.round((elapsedMs / 1000 + wrongCount * PENALTY_SECONDS) * 100) / 100;

  return (
    <div className="flex w-full flex-col items-center px-4">
      {/* 상단 통계 바 */}
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">진행</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {phase === "playing" ? `${currentIndex + 1} / ${TOTAL_QUESTIONS}` : `0 / ${TOTAL_QUESTIONS}`}
          </p>
        </div>
        <div className="rounded-xl border border-amber-800 bg-amber-950/60 px-3 py-3">
          <p className="text-xs text-amber-300">현재 기록 (패널티 포함)</p>
          <p className="mt-1 font-mono text-2xl font-black tabular-nums text-amber-400">
            {phase === "playing" ? `${currentTotalSeconds.toFixed(1)}s` : "0.0s"}
          </p>
        </div>
        <div className="rounded-xl border border-gray-800 bg-gray-900/60 px-3 py-3">
          <p className="text-xs text-gray-400">내 최고 기록</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums">
            {bestSeconds === null ? "—" : formatSeconds(bestSeconds)}
          </p>
        </div>
      </div>

      {/* 게임 카드 영역 */}
      <div className="relative mt-4 flex h-[380px] w-full max-w-md flex-col items-center justify-between overflow-hidden rounded-3xl border-2 border-gray-800 bg-gray-950 p-6 sm:h-[420px]">
        {phase === "idle" && (
          <div className="my-auto flex flex-col items-center justify-center text-center">
            <span className="text-4xl">⚡✊✌️🖐️</span>
            <span className="mt-4 text-3xl font-black text-white">청개구리 가위바위보</span>
            <span className="mt-2 text-sm text-gray-400">
              ‘이겨라!’와 ‘져라!’ 지시어에 맞춰 20문제를 가장 빠르게 돌파하세요
            </span>
            <div className="mt-4 rounded-xl border border-gray-800 bg-gray-900/80 px-4 py-2 text-xs text-gray-400">
              <span className="text-emerald-400 font-bold">이겨라</span>: 상대를 이기는 손 /{" "}
              <span className="text-rose-400 font-bold">져라</span>: 상대에게 지는 손!
              <br />
              오답 1회당 <span className="text-amber-300 font-bold">+1.0초</span> 패널티
            </div>
            <Button
              onClick={startGame}
              className="mt-6 rounded-full bg-emerald-500 px-10 py-3 font-bold text-black transition-colors hover:bg-emerald-400"
            >
              시작하기
            </Button>
          </div>
        )}

        {phase === "countdown" && (
          <div className="my-auto flex flex-col items-center justify-center">
            <span className="text-sm text-gray-400">준비하세요</span>
            <span className="mt-2 font-mono text-7xl font-black text-emerald-400">
              {Math.max(1, countdown)}
            </span>
            <span className="mt-4 text-xs text-gray-500">
              지시어 색상과 상대 손을 빠르게 읽으세요
            </span>
          </div>
        )}

        {phase === "playing" && currentQ && opponentConfig && directiveConfig && (
          <div className="flex h-full w-full flex-col items-center justify-between">
            {/* 진행 바 */}
            <div className="w-full">
              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-emerald-500 transition-all duration-150"
                  style={{
                    width: `${((currentIndex) / TOTAL_QUESTIONS) * 100}%`,
                  }}
                />
              </div>
              <div className="mt-1 flex items-center justify-between text-xs text-gray-400">
                <span>남은 문제: {TOTAL_QUESTIONS - currentIndex}개</span>
                {wrongCount > 0 && (
                  <span className="text-rose-400 font-semibold">
                    오답 {wrongCount}개 (+{wrongCount * PENALTY_SECONDS}s)
                  </span>
                )}
              </div>
            </div>

            {/* 지시어 배지 + 상대 손 */}
            <div
              className={`flex flex-col items-center justify-center rounded-2xl border-2 px-8 py-5 transition-all duration-150 ${
                directiveConfig.borderClass
              } ${
                feedback === "correct"
                  ? "ring-4 ring-emerald-500/50 bg-emerald-950/30"
                  : feedback === "wrong"
                  ? "ring-4 ring-rose-500/50 bg-rose-950/30"
                  : "bg-gray-900/80"
              }`}
            >
              <span
                className={`rounded-full border px-4 py-1 text-sm font-black uppercase tracking-wider ${directiveConfig.badgeClass}`}
              >
                {directiveConfig.label}
              </span>
              <span className="mt-1 text-xs text-gray-400">
                {directiveConfig.description}
              </span>

              <div className="my-2 flex flex-col items-center">
                <span className="text-6xl sm:text-7xl select-none animate-bounce-short">
                  {opponentConfig.icon}
                </span>
                <span className="text-xs text-gray-300 font-bold mt-1">
                  상대: {opponentConfig.label}
                </span>
              </div>
            </div>

            {/* 선택지 3버튼 (가위, 바위, 보) */}
            <div className="w-full">
              <div className="grid grid-cols-3 gap-3">
                {HAND_OPTIONS.map((hand, idx) => {
                  const item = HAND_CONFIG[hand];
                  return (
                    <button
                      key={hand}
                      type="button"
                      onClick={() => handleSelectHand(hand)}
                      className="group flex flex-col items-center justify-center rounded-2xl border-2 border-gray-700 bg-gray-900 py-3 sm:py-4 transition-all duration-100 hover:border-emerald-400 hover:bg-gray-800 active:scale-95"
                    >
                      <span className="text-3xl sm:text-4xl group-hover:scale-110 transition-transform">
                        {item.icon}
                      </span>
                      <span className="mt-1 text-xs sm:text-sm font-bold text-gray-200">
                        {item.label}
                      </span>
                      <span className="mt-0.5 text-[10px] text-gray-500">
                        {idx + 1}키
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {phase === "finished" && (
          <div className="my-auto flex flex-col items-center justify-center text-center">
            <span className="text-3xl font-black text-white">완료!</span>
            <span className="mt-3 font-mono text-4xl font-black text-amber-400">
              {currentTotalSeconds.toFixed(2)}초
            </span>
            <span className="mt-2 text-sm text-gray-400">
              오답 {wrongCount}회 (패널티 +{wrongCount * PENALTY_SECONDS}초)
            </span>
            <span className="mt-3 text-xs text-gray-500">
              결과 화면으로 이동합니다…
            </span>
          </div>
        )}
      </div>

      {/* 안내 문구 */}
      <Text className="mt-4 text-center text-sm text-gray-400">
        상대 손과 <span className="font-bold text-emerald-400">이겨라</span> /{" "}
        <span className="font-bold text-rose-400">져라</span> 지시어에 맞춰
        알맞은 손을 고르세요.
      </Text>
      <Text className="mt-1 text-center text-xs text-gray-500">
        오답 1회당 +1.0초 패널티가 붙습니다. PC에서는 숫자키 1·2·3이나 Q·W·E로도 선택할 수 있어요.
      </Text>
    </div>
  );
};

export default RpsRushGame;
