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
  GAME_SECONDS,
  formatCps,
  getGrade,
  loadRecords,
  nextGradeGoal,
  toCps,
  type TapSpeedRecord,
} from "../../lib/tapSpeed";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export default function TapSpeedResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<TapSpeedRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const latest = records[0];
  const tapsParam = Number(searchParams.get("taps"));
  const cpsParam = Number(searchParams.get("cps"));
  const peakParam = Number(searchParams.get("peak"));

  const taps =
    searchParams.get("taps") !== null && Number.isFinite(tapsParam) && tapsParam >= 0
      ? tapsParam
      : (latest?.taps ?? 0);
  const cps =
    searchParams.get("cps") !== null && Number.isFinite(cpsParam) && cpsParam >= 0
      ? cpsParam
      : toCps(taps, GAME_SECONDS);
  const peakCpsValue =
    searchParams.get("peak") !== null && Number.isFinite(peakParam) && peakParam >= 0
      ? peakParam
      : (latest?.peakCps ?? 0);
  const isNewRecord = searchParams.get("new") === "1";

  const grade = getGrade(taps);
  const bestTaps = records.length > 0 ? Math.max(...records.map((item) => item.taps)) : taps;
  const recentRecords = records.slice(0, 5);
  const nextGoal = nextGradeGoal(taps);

  const handleShare = async () => {
    setShareMessage("");
    const outcome = await shareResult({
      title: "10초 광클 챌린지",
      text: `${GAME_SECONDS}초 동안 ${taps}회 광클! 평균 ${formatCps(cps)} CPS · ${grade.grade}등급이에요. 너도 해봐요.`,
      url: window.location.href,
      imageUrl: "/og-tap-speed.jpg",
    });
    setShareMessage(shareOutcomeMessage(outcome));
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          10초 광클 챌린지 결과
        </Heading>
        <Text className="text-2xl mb-6">10 Second Tap Speed Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>등급 {grade.grade}</Badge>
            <Text className="mt-5 text-sm text-gray-400">10초 동안</Text>
            <p className={`mt-1 font-mono text-5xl font-black tabular-nums ${grade.textClass}`}>
              {taps}
              <span className="ml-1 text-2xl font-bold">회</span>
            </p>
            {isNewRecord && (
              <Badge className="mt-3 border-yellow-300 bg-yellow-400/15 text-yellow-300">
                🏆 신기록 달성!
              </Badge>
            )}
            <Text className="mt-3 text-sm text-gray-300">{grade.message}</Text>
            <Text className="mt-1 text-xs text-gray-500">
              {nextGoal === null
                ? "최고 등급이에요. 이 기록을 지킬 수 있을까요?"
                : `${nextGoal.grade}등급까지 ${nextGoal.gap}회 남았어요.`}
            </Text>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <ResultStat label="평균 CPS" value={formatCps(cps)} />
            <ResultStat label="최고 CPS(1초)" value={`${peakCpsValue}회`} />
            <ResultStat label="최고 터치" value={`${bestTaps}회`} />
          </div>

          <div className="mt-4 text-left">
            <Text className="text-xs leading-5 text-gray-500">
              {GAME_SECONDS}초 동안 {taps}번 두드려 평균 초당 {formatCps(cps)}회를 기록했어요. 1초
              창 안에서 가장 많이 누른 순간은 {peakCpsValue}회입니다. 기록은 이 브라우저에만
              저장됩니다.
            </Text>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/tap-speed")}
              className="w-full rounded-full bg-orange-500 px-6 py-3 font-bold text-white transition-colors hover:bg-orange-400"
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
                      {record.taps}회
                      <span className="ml-1 text-xs text-gray-500">
                        (평균 {formatCps(record.cps)} · 최고 {record.peakCps})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/tap-speed" className="hover:text-white">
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
