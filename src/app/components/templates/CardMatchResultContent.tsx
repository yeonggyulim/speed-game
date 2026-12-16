"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams, type ReadonlyURLSearchParams } from "next/navigation";
import Badge from "@atoms/Badge";
import Button from "@atoms/Button";
import Heading from "@atoms/Heading";
import Link from "@atoms/Link";
import Text from "@atoms/Text";
import ResultStat from "@molecules/ResultStat";
import { shareOutcomeMessage, shareResult } from "../../lib/share";
import {
  GAME_DURATION_SECONDS,
  PAIR_COUNT,
  getGrade,
  loadRecords,
  type CardMatchRecord,
} from "../../lib/cardMatch";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

function readNumber(
  searchParams: ReadonlyURLSearchParams,
  key: string,
  fallback: number,
): number {
  const raw = searchParams.get(key);
  if (raw === null) return fallback;
  const value = Number(raw);
  if (!Number.isFinite(value) || value < 0) return fallback;
  return value;
}

export default function CardMatchResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<CardMatchRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const latest = records[0];
  const score = Math.round(readNumber(searchParams, "score", latest?.score ?? 0));
  const matchedPairs = Math.min(
    PAIR_COUNT,
    Math.round(readNumber(searchParams, "pairs", latest?.matchedPairs ?? 0)),
  );
  const flips = Math.round(readNumber(searchParams, "flips", latest?.flips ?? 0));
  const mistakes = Math.round(readNumber(searchParams, "wrong", latest?.mistakes ?? 0));
  const clearedParam = searchParams.get("clear");
  const cleared = clearedParam !== null ? clearedParam === "1" : (latest?.cleared ?? false);
  const clearMs = Math.round(readNumber(searchParams, "ms", latest?.clearMs ?? 0));
  const bonus = Math.round(readNumber(searchParams, "bonus", 0));
  const maxCombo = Math.round(readNumber(searchParams, "combo", latest?.maxCombo ?? 0));
  const isNewRecord = searchParams.get("new") === "1";

  const grade = getGrade(score);
  const bestScore = records.length > 0 ? Math.max(...records.map((item) => item.score)) : score;
  const clearSeconds = (clearMs / 1000).toFixed(1);
  const timeLeftSeconds = cleared
    ? Math.max(0, GAME_DURATION_SECONDS - clearMs / 1000).toFixed(1)
    : "0.0";

  const handleShare = async () => {
    setShareMessage("");
    const outcome = await shareResult({
      title: "기억의 카드 짝맞추기",
      text: cleared
        ? `${clearSeconds}초 만에 ${PAIR_COUNT}쌍 카드를 다 맞혀 ${score.toLocaleString()}점! ${grade.grade}등급이에요. 당신의 기억력은?`
        : `${GAME_DURATION_SECONDS}초 동안 카드 ${matchedPairs}쌍을 맞혀 ${score.toLocaleString()}점! ${grade.grade}등급이에요. 당신의 기억력은?`,
      url: window.location.href,
      imageUrl: "/og-card-match.jpg",
    });
    setShareMessage(shareOutcomeMessage(outcome));
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          기억의 카드 짝맞추기 결과
        </Heading>
        <Text className="text-2xl mb-6">Card Match Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>등급 {grade.grade}</Badge>
            <Text className="mt-5 text-sm text-gray-400">
              {GAME_DURATION_SECONDS}초 카드 짝맞추기 점수
            </Text>
            <p className={`mt-1 font-mono text-5xl font-black tabular-nums ${grade.textClass}`}>
              {score.toLocaleString()}
              <span className="ml-1 text-2xl font-bold">점</span>
            </p>
            {isNewRecord && score > 0 && (
              <Badge className="mt-3 border-yellow-300 bg-yellow-400/15 text-yellow-300">
                🏆 신기록 달성!
              </Badge>
            )}
            <Text className="mt-3 text-sm text-gray-300">{grade.message}</Text>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <ResultStat label="맞힌 쌍" value={`${matchedPairs}/${PAIR_COUNT}쌍`} />
            <ResultStat label="클리어 시간" value={cleared ? `${clearSeconds}초` : "—"} />
            <ResultStat
              label="시간 보너스"
              value={cleared ? `+${bonus.toLocaleString()}점` : "0점"}
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <ResultStat label="뒤집은 횟수" value={`${flips}번`} />
            <ResultStat label="실수" value={`${mistakes}회`} />
            <ResultStat label="최고 연속" value={maxCombo > 0 ? `${maxCombo}연속` : "—"} />
          </div>

          <div className="mt-4 text-left">
            <Text className="text-xs leading-5 text-gray-500">
              {cleared
                ? `${PAIR_COUNT}쌍을 ${clearSeconds}초 만에 모두 맞혔습니다. 남은 ${timeLeftSeconds}초가 시간 보너스 ${bonus.toLocaleString()}점으로 바뀌었어요. 기록은 이 브라우저에만 저장됩니다.`
                : `${GAME_DURATION_SECONDS}초 동안 ${matchedPairs}쌍을 맞혔습니다. ${PAIR_COUNT}쌍을 모두 맞히면 남은 시간이 점수 보너스로 더해집니다. 기록은 이 브라우저에만 저장됩니다.`}
            </Text>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/card-match")}
              className="w-full rounded-full bg-cyan-400 px-6 py-3 font-bold text-black transition-colors hover:bg-cyan-300"
            >
              다시 하기
            </Button>
            <Button
              onClick={handleShare}
              className="w-full rounded-full border border-gray-600 bg-gray-800 px-6 py-3 font-bold text-white transition-colors hover:bg-gray-700"
            >
              공유하기
            </Button>
          </div>
          {shareMessage && <Text className="mt-3 text-sm text-gray-400">{shareMessage}</Text>}

          <div className="mt-8 text-left">
            <p className="text-sm font-bold text-gray-300">최근 기록</p>
            {records.length === 0 ? (
              <Text className="mt-2 text-sm text-gray-500">
                저장된 기록이 없어요. 한 판 더 하면 기록이 쌓입니다.
              </Text>
            ) : (
              <ul className="mt-2 divide-y divide-gray-800">
                {records.slice(0, 5).map((record, index) => (
                  <li
                    key={`${record.date}-${index}`}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <span className="text-gray-400">
                      {dateFormatter.format(new Date(record.date))}
                    </span>
                    <span className="font-mono tabular-nums text-gray-200">
                      {record.score.toLocaleString()}점
                      <span className="ml-1 text-xs text-gray-500">
                        ({record.cleared ? "클리어" : `${record.matchedPairs}쌍`})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <Text className="mt-3 text-xs text-gray-500">
              최고 기록: {bestScore.toLocaleString()}점
            </Text>
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/card-match" className="hover:text-white">
              다시 도전
            </Link>
            <Link href="/" className="hover:text-white">
              다른 게임 보기
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
