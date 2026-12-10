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
  TOTAL_BEATS,
  accuracyPercent,
  formatAvgError,
  getGrade,
  loadRecords,
  nextGradeGoal,
  type RhythmBeatRecord,
} from "../../lib/rhythmBeat";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

function toCountParam(value: string | null): number | null {
  if (value === null) return null;
  const parsed = Number(value);
  if (!Number.isFinite(parsed) || parsed < 0) return null;
  return Math.round(parsed);
}

export default function RhythmBeatResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<RhythmBeatRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const latest = records[0];
  const scoreParam = toCountParam(searchParams.get("score"));
  const perfectParam = toCountParam(searchParams.get("perfect"));
  const greatParam = toCountParam(searchParams.get("great"));
  const goodParam = toCountParam(searchParams.get("good"));
  const missParam = toCountParam(searchParams.get("miss"));
  const comboParam = toCountParam(searchParams.get("combo"));
  const errorParam = toCountParam(searchParams.get("err"));

  const score = scoreParam ?? latest?.score ?? 0;
  const perfect = perfectParam ?? latest?.perfect ?? 0;
  const great = greatParam ?? latest?.great ?? 0;
  const good = goodParam ?? latest?.good ?? 0;
  const miss = missParam ?? latest?.miss ?? 0;
  const maxCombo = comboParam ?? latest?.maxCombo ?? 0;
  const avgError = errorParam ?? latest?.avgError ?? 0;
  const isNewRecord = searchParams.get("new") === "1";

  const grade = getGrade(score);
  const bestScore = records.length > 0 ? Math.max(...records.map((item) => item.score)) : score;
  const recentRecords = records.slice(0, 5);
  const nextGoal = nextGradeGoal(score);
  const accuracy = accuracyPercent(score);

  const handleShare = async () => {
    setShareMessage("");
    const outcome = await shareResult({
      title: "리듬 박자 챌린지",
      text: `${TOTAL_BEATS}박자 중 ${score}점! 정확도 ${accuracy}% · ${grade.grade}등급이에요. 박자 감각 테스트해 보세요.`,
      url: window.location.href,
      imageUrl: "/og-rhythm-beat.jpg",
    });
    setShareMessage(shareOutcomeMessage(outcome));
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          리듬 박자 챌린지 결과
        </Heading>
        <Text className="text-2xl mb-6">Rhythm Beat Challenge Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>등급 {grade.grade}</Badge>
            <Text className="mt-5 text-sm text-gray-400">{TOTAL_BEATS}박자 중</Text>
            <p className={`mt-1 font-mono text-5xl font-black tabular-nums ${grade.textClass}`}>
              {score}
              <span className="ml-1 text-2xl font-bold">점</span>
            </p>
            {isNewRecord && (
              <Badge className="mt-3 border-yellow-300 bg-yellow-400/15 text-yellow-300">
                🏆 신기록 달성!
              </Badge>
            )}
            <Text className="mt-3 text-sm text-gray-300">{grade.message}</Text>
            <Text className="mt-1 text-xs text-gray-500">
              {nextGoal === null
                ? "최고 등급이에요. 이 박자 감각을 지켜 볼까요?"
                : `${nextGoal.grade}등급까지 ${nextGoal.gap}점 남았어요.`}
            </Text>
          </div>

          <div className="mt-6 grid grid-cols-4 gap-2">
            <ResultStat label="PERFECT" value={`${perfect}`} />
            <ResultStat label="GREAT" value={`${great}`} />
            <ResultStat label="GOOD" value={`${good}`} />
            <ResultStat label="MISS" value={`${miss}`} />
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2">
            <ResultStat label="최대 콤보" value={`${maxCombo}`} />
            <ResultStat label="평균 오차" value={formatAvgError(avgError)} />
            <ResultStat label="최고 점수" value={`${bestScore}점`} />
          </div>

          <div className="mt-4 text-left">
            <Text className="text-xs leading-5 text-gray-500">
              정확도 {accuracy}%. 명중한 박자의 평균 오차는 {formatAvgError(avgError)}이고, GOOD
              이상을 {maxCombo}개까지 이어 붙였어요. 기록은 이 브라우저에만 저장됩니다.
            </Text>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/rhythm-beat")}
              className="w-full rounded-full bg-sky-500 px-6 py-3 font-bold text-white transition-colors hover:bg-sky-400"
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
                      {record.score}점
                      <span className="ml-1 text-xs text-gray-500">
                        (P{record.perfect} · 오차 {formatAvgError(record.avgError)})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/rhythm-beat" className="hover:text-white">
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
