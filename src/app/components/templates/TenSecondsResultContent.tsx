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
  TARGET_MS,
  deltaLabel,
  formatDelta,
  formatTotal,
  getGrade,
  loadRecords,
  type TenSecondsRecord,
} from "../../lib/tenSeconds";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export default function TenSecondsResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<TenSecondsRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  const totalParam = Number(searchParams.get("total"));
  const errorsParam = searchParams.get("errors") ?? "";

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const parsedErrors = errorsParam
    .split(",")
    .map((value) => Number(value))
    .filter((value) => Number.isFinite(value));

  const latest = records[0];
  const errors = parsedErrors.length > 0 ? parsedErrors : (latest?.errors ?? []);
  const totalErrorMs =
    Number.isFinite(totalParam) && totalParam >= 0
      ? totalParam
      : errors.reduce((sum, error) => sum + Math.abs(error), 0);
  const isNewRecord = searchParams.get("new") === "1";

  const grade = getGrade(totalErrorMs, errors.length);
  const averageMs = totalErrorMs / Math.max(errors.length, 1);
  const bestTotalMs =
    records.length > 0 ? Math.min(...records.map((record) => record.totalErrorMs)) : totalErrorMs;
  const recentRecords = records.slice(0, 5);

  const handleShare = async () => {
    setShareMessage("");
    const outcome = await shareResult({
      title: "10초 감각 테스트",
      text: `${errors.length}번의 도전 총오차 ${formatTotal(totalErrorMs)}초! ${grade.grade}등급이에요. 너도 해봐요.`,
      url: window.location.href,
      imageUrl: "/og-ten-seconds.jpg",
    });
    setShareMessage(shareOutcomeMessage(outcome));
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          10초 감각 테스트 결과
        </Heading>
        <Text className="text-2xl mb-6">10 Second Sense Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>등급 {grade.grade}</Badge>
            <Text className="mt-5 text-sm text-gray-400">총오차</Text>
            <p className={`mt-1 font-mono text-5xl font-black tabular-nums ${grade.textClass}`}>
              {formatTotal(totalErrorMs)}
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
            <ResultStat label="도전 횟수" value={`${errors.length}회`} />
            <ResultStat label="평균 오차" value={`${formatTotal(averageMs)}초`} />
            <ResultStat label="최고 총오차" value={`${formatTotal(bestTotalMs)}초`} />
          </div>

          <div className="mt-6 text-left">
            <p className="text-sm font-bold text-gray-300">회차별 오차</p>
            <ul className="mt-2 divide-y divide-gray-800">
              {errors.map((error, index) => (
                <li
                  key={`${index}-${error}`}
                  className="flex items-center justify-between py-2 text-sm"
                >
                  <span className="text-gray-400">{index + 1}회차</span>
                  <span className="font-mono tabular-nums text-gray-200">
                    {formatDelta(error)}초
                    <span
                      className={`ml-2 text-xs ${
                        error > 0 ? "text-red-400" : error < 0 ? "text-blue-400" : "text-green-400"
                      }`}
                    >
                      {deltaLabel(error)}
                    </span>
                  </span>
                </li>
              ))}
              {errors.length === 0 && (
                <li className="py-2 text-sm text-gray-500">기록된 회차가 없어요.</li>
              )}
            </ul>
            <Text className="mt-2 text-xs text-gray-500">
              목표는 {formatTotal(TARGET_MS)}초예요. 양수는 늦게, 음수는 빠르게 멈춘 것입니다.
            </Text>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/ten-seconds")}
              className="w-full rounded-full bg-blue-600 px-6 py-3 font-bold text-white transition-colors hover:bg-blue-500"
            >
              다시 하기
            </Button>
            <Button
              onClick={handleShare}
              className="w-full rounded-full bg-yellow-500 px-6 py-3 font-bold text-black transition-colors hover:bg-yellow-400"
            >
              공유하기
            </Button>
          </div>
          {shareMessage && <Text className="mt-3 text-sm text-gray-400">{shareMessage}</Text>}

          <div className="mt-8 text-left">
            <p className="text-sm font-bold text-gray-300">최근 기록</p>
            {recentRecords.length === 0 ? (
              <Text className="mt-2 text-sm text-gray-500">
                저장된 기록이 없어요. 한 판 더 하면 기록이 쌓입니다.
              </Text>
            ) : (
              <ul className="mt-2 divide-y divide-gray-800">
                {recentRecords.map((record, index) => (
                  <li
                    key={`${record.date}-${index}`}
                    className="flex items-center justify-between py-2 text-sm"
                  >
                    <span className="text-gray-400">
                      {dateFormatter.format(new Date(record.date))}
                    </span>
                    <span className="font-mono tabular-nums text-gray-200">
                      {formatTotal(record.totalErrorMs)}초
                      <span className="ml-1 text-xs text-gray-500">
                        (오차 {record.errors.map((error) => formatDelta(error)).join(" / ")})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/ten-seconds" className="hover:text-white">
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
