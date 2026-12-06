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
  ERROR_PENALTY_MS,
  ROUNDS,
  averageReactionMs,
  formatSeconds,
  getGrade,
  loadRecords,
  type StroopRecord,
} from "../../lib/stroop";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export default function StroopResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<StroopRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const totalParam = Number(searchParams.get("total"));
  const correctParam = Number(searchParams.get("correct"));
  const wrongParam = Number(searchParams.get("wrong"));

  const latest = records[0];
  const totalMs =
    Number.isFinite(totalParam) && totalParam >= 0 ? totalParam : (latest?.totalMs ?? 0);
  const correct =
    Number.isFinite(correctParam) && correctParam >= 0
      ? correctParam
      : (latest?.correct ?? ROUNDS);
  const wrong =
    Number.isFinite(wrongParam) && wrongParam >= 0 ? wrongParam : (latest?.wrong ?? 0);
  const isNewRecord = searchParams.get("new") === "1";

  const grade = getGrade(totalMs);
  const averageMs = averageReactionMs(totalMs, wrong);
  const bestTotalMs =
    records.length > 0 ? Math.min(...records.map((record) => record.totalMs)) : totalMs;
  const recentRecords = records.slice(0, 5);

  const handleShare = async () => {
    setShareMessage("");
    const outcome = await shareResult({
      title: "색깔 스트룹 테스트",
      text: `20문제 총 ${formatSeconds(totalMs)}초, 정답 ${correct}개! ${grade.grade}등급이에요. 너도 해봐요.`,
      url: window.location.href,
      imageUrl: "/og-stroop.jpg",
    });
    setShareMessage(shareOutcomeMessage(outcome));
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          색깔 스트룹 테스트 결과
        </Heading>
        <Text className="text-2xl mb-6">Color Stroop Test Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>등급 {grade.grade}</Badge>
            <Text className="mt-5 text-sm text-gray-400">총 기록</Text>
            <p className={`mt-1 font-mono text-5xl font-black tabular-nums ${grade.textClass}`}>
              {formatSeconds(totalMs)}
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
            <ResultStat label="정답" value={`${correct} / ${ROUNDS}`} />
            <ResultStat label="오답" value={`${wrong}개`} />
            <ResultStat label="평균 반응" value={`${(averageMs / 1000).toFixed(2)}초`} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            <ResultStat label="오답 패널티" value={`+${(wrong * ERROR_PENALTY_MS) / 1000}초`} />
            <ResultStat label="최고 총기록" value={`${formatSeconds(bestTotalMs)}초`} />
          </div>

          <div className="mt-4 text-left">
            <Text className="text-xs leading-5 text-gray-500">
              총 기록은 20문제의 반응 시간을 모두 더한 값에 오답 1개당 1.00초를 더한 것이에요.
              평균 반응은 패널티를 뺀 순수 반응 시간을 20으로 나눈 값입니다.
            </Text>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/stroop")}
              className="w-full rounded-full bg-purple-600 px-6 py-3 font-bold text-white transition-colors hover:bg-purple-500"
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
                      {formatSeconds(record.totalMs)}초
                      <span className="ml-1 text-xs text-gray-500">
                        (정답 {record.correct} / 오답 {record.wrong})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/stroop" className="hover:text-white">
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
