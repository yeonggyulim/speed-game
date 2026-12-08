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
  formatMs,
  getGrade,
  loadRecords,
  type TargetTapRecord,
} from "../../lib/targetTap";

const dateFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
});

export default function TargetTapResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<TargetTapRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const latest = records[0];
  const scoreParam = Number(searchParams.get("score"));
  const hitsParam = Number(searchParams.get("hits"));
  const missesParam = Number(searchParams.get("misses"));
  const comboParam = Number(searchParams.get("combo"));
  const avgParam = Number(searchParams.get("avg"));

  const score =
    searchParams.get("score") !== null && Number.isFinite(scoreParam) && scoreParam >= 0
      ? scoreParam
      : (latest?.score ?? 0);
  const hits =
    searchParams.get("hits") !== null && Number.isFinite(hitsParam) && hitsParam >= 0
      ? hitsParam
      : (latest?.hits ?? 0);
  const misses =
    searchParams.get("misses") !== null && Number.isFinite(missesParam) && missesParam >= 0
      ? missesParam
      : (latest?.misses ?? 0);
  const maxCombo =
    searchParams.get("combo") !== null && Number.isFinite(comboParam) && comboParam >= 0
      ? comboParam
      : (latest?.maxCombo ?? 0);
  const avgMs =
    searchParams.get("avg") !== null && Number.isFinite(avgParam) && avgParam >= 0
      ? avgParam
      : (latest?.avgMs ?? 0);
  const isNewRecord = searchParams.get("new") === "1";

  const grade = getGrade(hits);
  const bestScore = records.length > 0 ? Math.max(...records.map((item) => item.score)) : score;
  const recentRecords = records.slice(0, 5);
  const accuracy = hits + misses > 0 ? Math.round((hits / (hits + misses)) * 100) : 0;

  const handleShare = async () => {
    setShareMessage("");
    const outcome = await shareResult({
      title: "스피드 타겟 터치",
      text: `${GAME_SECONDS}초 동안 타겟 ${hits}개 명중! ${score}점 · ${grade.grade}등급이에요. 너도 해봐요.`,
      url: window.location.href,
      imageUrl: "/og-target-tap.jpg",
    });
    setShareMessage(shareOutcomeMessage(outcome));
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          스피드 타겟 터치 결과
        </Heading>
        <Text className="text-2xl mb-6">Target Tap Test Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>등급 {grade.grade}</Badge>
            <Text className="mt-5 text-sm text-gray-400">최종 점수</Text>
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
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <ResultStat label="명중" value={`${hits}개`} />
            <ResultStat label="미스" value={`${misses}회`} />
            <ResultStat label="최대 콤보" value={`${maxCombo}`} />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <ResultStat label="평균 반응" value={avgMs > 0 ? formatMs(avgMs) : "—"} />
            <ResultStat label="명중률" value={`${accuracy}%`} />
            <ResultStat label="최고 점수" value={`${bestScore}점`} />
          </div>

          <div className="mt-4 text-left">
            <Text className="text-xs leading-5 text-gray-500">
              {GAME_SECONDS}초 동안 타겟 {hits}개를 맞히고 {misses}번 빈 곳을 눌렀어요. 명중할 때마다
              기본 100점에 속도 보너스가 붙고, 5콤보부터 최대 ×1.5 배율이 적용됩니다. 기록은 이
              브라우저에만 저장됩니다.
            </Text>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/target-tap")}
              className="w-full rounded-full bg-red-500 px-6 py-3 font-bold text-white transition-colors hover:bg-red-400"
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
                        (명중 {record.hits} · 콤보 {record.maxCombo})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/target-tap" className="hover:text-white">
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
