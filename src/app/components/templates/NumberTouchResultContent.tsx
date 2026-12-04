"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Badge from "@atoms/Badge";
import Button from "@atoms/Button";
import Heading from "@atoms/Heading";
import Link from "@atoms/Link";
import Text from "@atoms/Text";
import ResultStat from "@molecules/ResultStat";
import { shareResult } from "../../lib/share";
import {
  formatSeconds,
  getGrade,
  loadRecords,
  type NumberTouchRecord,
} from "../../lib/numberTouch";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export default function NumberTouchResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<NumberTouchRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const timeParam = Number(searchParams.get("time"));
  const rawParam = Number(searchParams.get("raw"));
  const penaltyParam = Number(searchParams.get("penalty"));
  const latest = records[0];

  const totalMs = Number.isFinite(timeParam) && timeParam > 0 ? timeParam : (latest?.timeMs ?? 0);
  const rawMs = Number.isFinite(rawParam) && rawParam >= 0 ? rawParam : (latest?.rawMs ?? 0);
  const penalty = Number.isFinite(penaltyParam) && penaltyParam >= 0 ? penaltyParam : (latest?.penalty ?? 0);
  const isNewRecord = searchParams.get("new") === "1";

  const grade = getGrade(totalMs);
  const bestMs = records.length > 0 ? Math.min(...records.map((record) => record.timeMs)) : totalMs;
  const recentRecords = records.slice(0, 5);

  const handleShare = async () => {
    const outcome = await shareResult({
      title: "1 to 25 스피드 터치",
      text: `1부터 25까지 ${formatSeconds(totalMs)}초! ${grade.grade}등급이에요. 너도 해봐요.`,
      url: window.location.href,
    });

    if (outcome === "kakao") setShareMessage("카카오톡 공유 창을 열었어요.");
    else if (outcome === "share") setShareMessage("공유 창을 열었어요.");
    else if (outcome === "copied") setShareMessage("결과 링크를 복사했어요. 붙여넣기로 공유해 보세요.");
    else if (outcome === "cancelled") setShareMessage("공유를 취소했어요.");
    else setShareMessage("공유를 열지 못했어요. 주소창의 링크를 복사해 주세요.");
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          1 to 25 스피드 터치 결과
        </Heading>
        <Text className="text-2xl mb-6">1 to 25 Speed Touch Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>등급 {grade.grade}</Badge>
            <Text className="mt-5 text-sm text-gray-400">기록</Text>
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
            <ResultStat label="터치 시간" value={`${formatSeconds(rawMs)}초`} />
            <ResultStat label="패널티" value={`${penalty}회`} />
            <ResultStat label="최고 기록" value={`${formatSeconds(bestMs)}초`} />
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/number-touch")}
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
                      {formatSeconds(record.timeMs)}초
                      <span className="ml-1 text-xs text-gray-500">
                        (실수 {record.penalty})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/number-touch" className="hover:text-white">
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
