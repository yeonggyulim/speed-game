"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Badge from "@atoms/Badge";
import Button from "@atoms/Button";
import Heading from "@atoms/Heading";
import Link from "@atoms/Link";
import Text from "@atoms/Text";
import ResultStat from "@molecules/ResultStat";
import { shareOutcomeMessage, shareResult } from "../../lib/share";
import {
  PENALTY_SECONDS,
  TOTAL_QUESTIONS,
  formatSeconds,
  getGrade,
  loadRecords,
  type RpsRushRecord,
} from "../../lib/rpsRush";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export default function RpsRushResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<RpsRushRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const latest = records[0];
  const totalParam = Number(searchParams.get("total"));
  const rawParam = Number(searchParams.get("raw"));
  const wrongParam = Number(searchParams.get("wrong"));
  const penaltyParam = Number(searchParams.get("penalty"));

  const totalSeconds =
    searchParams.get("total") !== null &&
    Number.isFinite(totalParam) &&
    totalParam >= 0
      ? totalParam
      : (latest?.totalSeconds ?? 0);

  const rawSeconds =
    searchParams.get("raw") !== null && Number.isFinite(rawParam) && rawParam >= 0
      ? rawParam
      : (latest?.rawSeconds ?? 0);

  const wrongCount =
    searchParams.get("wrong") !== null &&
    Number.isFinite(wrongParam) &&
    wrongParam >= 0
      ? wrongParam
      : (latest?.wrongCount ?? 0);

  const penaltySeconds =
    searchParams.get("penalty") !== null &&
    Number.isFinite(penaltyParam) &&
    penaltyParam >= 0
      ? penaltyParam
      : (latest?.penaltySeconds ?? 0);

  const isNewRecord = searchParams.get("new") === "1";
  const grade = getGrade(totalSeconds);
  const bestSeconds =
    records.length > 0
      ? Math.min(...records.map((item) => item.totalSeconds))
      : totalSeconds;

  const correctCount = TOTAL_QUESTIONS - wrongCount;
  const accuracy = Math.round((correctCount / TOTAL_QUESTIONS) * 100);
  const avgPerQuestion =
    totalSeconds > 0 ? (totalSeconds / TOTAL_QUESTIONS).toFixed(2) : "0.00";

  const handleShare = async () => {
    setShareMessage("");
    const outcome = await shareResult({
      title: "청개구리 가위바위보",
      text: `20문제 총 ${formatSeconds(
        totalSeconds,
      )} 돌파! ${accuracy}% 정답률로 ${grade.grade}등급이에요. 너도 해봐요.`,
      url: window.location.href,
      imageUrl: "/og-rps-rush.jpg",
    });
    setShareMessage(shareOutcomeMessage(outcome));
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          청개구리 가위바위보 결과
        </Heading>
        <Text className="text-2xl mb-6">Reverse Rock-Paper-Scissors Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>
              등급 {grade.grade}
            </Badge>
            <Text className="mt-5 text-sm text-gray-400">총 기록 (패널티 포함)</Text>
            <p
              className={`mt-1 font-mono text-5xl font-black tabular-nums ${grade.textClass}`}
            >
              {totalSeconds.toFixed(2)}
              <span className="ml-1 text-2xl font-bold">초</span>
            </p>
            {isNewRecord && (
              <Badge className="mt-3 border-yellow-300 bg-yellow-400/15 text-yellow-300">
                🏆 신기록 달성!
              </Badge>
            )}
            <Text className="mt-3 text-sm text-gray-300">{grade.message}</Text>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <ResultStat label="순수 소요시간" value={`${rawSeconds.toFixed(2)}초`} />
            <ResultStat label="오답 수" value={`${wrongCount}회`} />
            <ResultStat
              label="패널티"
              value={penaltySeconds > 0 ? `+${penaltySeconds.toFixed(1)}초` : "0초"}
            />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <ResultStat label="정답률" value={`${accuracy}%`} />
            <ResultStat label="문제당 평균" value={`${avgPerQuestion}초`} />
            <ResultStat
              label="최고 기록"
              value={bestSeconds > 0 ? `${bestSeconds.toFixed(2)}초` : "—"}
            />
          </div>

          <div className="mt-4 text-left">
            <Text className="text-xs leading-5 text-gray-500">
              총 20문제를 풀면서 순수 {rawSeconds.toFixed(2)}초가 걸렸고, 오답 {wrongCount}회로
              +{penaltySeconds.toFixed(1)}초의 패널티가 합산되었습니다 (오답 1회당 +
              {PENALTY_SECONDS}초). 기록은 이 브라우저에만 저장됩니다.
            </Text>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/rps-rush")}
              className="w-full rounded-full bg-emerald-500 px-6 py-3 font-bold text-black transition-colors hover:bg-emerald-400"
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
          {shareMessage && (
            <Text className="mt-3 text-sm text-gray-400">{shareMessage}</Text>
          )}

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
                      {record.totalSeconds.toFixed(2)}초
                      <span className="ml-1 text-xs text-gray-500">
                        (오답 {record.wrongCount})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/rps-rush" className="hover:text-white">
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
