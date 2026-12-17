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
  MAX_SEQUENCE_LENGTH,
  getGrade,
  loadRecords,
  type SimonPatternRecord,
} from "../../lib/simonPattern";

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

export default function SimonPatternResultContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [records, setRecords] = useState<SimonPatternRecord[]>([]);
  const [shareMessage, setShareMessage] = useState("");

  useEffect(() => {
    setRecords(loadRecords());
  }, []);

  const latest = records[0];
  const maxLength = Math.round(readNumber(searchParams, "max", latest?.maxLength ?? 0));
  const reachedLength = Math.round(
    readNumber(searchParams, "reached", latest?.reachedLength ?? maxLength),
  );
  const clearedRounds = Math.round(
    readNumber(searchParams, "rounds", latest?.clearedRounds ?? 0),
  );
  const correctTaps = Math.round(
    readNumber(searchParams, "correct", latest?.correctTaps ?? 0),
  );
  const playMs = Math.round(readNumber(searchParams, "playms", latest?.playMs ?? 0));
  const timeoutParam = searchParams.get("timeout");
  const timeout = timeoutParam !== null ? timeoutParam === "1" : (latest?.timeout ?? false);
  const perfectParam = searchParams.get("perfect");
  const perfect = perfectParam !== null ? perfectParam === "1" : (latest?.perfect ?? false);
  const isNewRecord = searchParams.get("new") === "1";

  const grade = getGrade(maxLength);
  const bestLength =
    records.length > 0 ? Math.max(...records.map((item) => item.maxLength)) : maxLength;
  const playSeconds = (playMs / 1000).toFixed(1);
  const endReason = perfect ? "완주 🏆" : timeout ? "시간 초과" : "오답";

  const handleShare = async () => {
    setShareMessage("");
    const text = perfect
      ? `사이먼 패턴 기억에서 ${MAX_SEQUENCE_LENGTH}개 순서를 모두 완주! ${grade.grade}등급이에요. 당신의 패턴 기억력은?`
      : maxLength > 0
        ? `빛나는 순서 ${maxLength}개까지 완성! 사이먼 패턴 기억 ${grade.grade}등급이에요. 당신의 패턴 기억력은?`
        : `사이먼 패턴 기억 ${reachedLength}개 순서에 도전했어요. 당신은 몇 개까지 기억하나요?`;
    const outcome = await shareResult({
      title: "사이먼 패턴 기억",
      text,
      url: window.location.href,
      imageUrl: "/og-simon-pattern.jpg",
    });
    setShareMessage(shareOutcomeMessage(outcome));
  };

  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          사이먼 패턴 기억 결과
        </Heading>
        <Text className="text-2xl mb-6">Simon Pattern Result</Text>
      </section>

      <div className="bg-blue-900 text-white text-center py-12 px-4">
        <div className="max-w-md mx-auto rounded-2xl border border-gray-700 bg-gray-900 p-6">
          <div className="flex flex-col items-center">
            <Badge className={`text-base ${grade.badgeClass}`}>등급 {grade.grade}</Badge>
            <Text className="mt-5 text-sm text-gray-400">완성한 최고 순서</Text>
            <p className={`mt-1 font-mono text-5xl font-black tabular-nums ${grade.textClass}`}>
              {maxLength}
              <span className="ml-1 text-2xl font-bold">개</span>
            </p>
            {isNewRecord && maxLength > 0 && (
              <Badge className="mt-3 border-yellow-300 bg-yellow-400/15 text-yellow-300">
                🏆 신기록 달성!
              </Badge>
            )}
            {perfect && (
              <Badge className="mt-3 border-yellow-300 bg-yellow-400/15 text-yellow-300">
                🎉 {MAX_SEQUENCE_LENGTH}개 완주!
              </Badge>
            )}
            <Text className="mt-3 text-sm text-gray-300">{grade.message}</Text>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2">
            <ResultStat label="완성한 최고 순서" value={`${maxLength}개`} />
            <ResultStat label="도전한 순서" value={`${reachedLength}개`} />
            <ResultStat label="플레이 시간" value={`${playSeconds}초`} />
          </div>

          <div className="mt-4 grid grid-cols-3 gap-2">
            <ResultStat label="완성한 라운드" value={`${clearedRounds}판`} />
            <ResultStat label="정확한 입력" value={`${correctTaps}회`} />
            <ResultStat label="종료 원인" value={endReason} />
          </div>

          <div className="mt-4 text-left">
            <Text className="text-xs leading-5 text-gray-500">
              {perfect
                ? `${MAX_SEQUENCE_LENGTH}개 순서를 모두 완성해 완주했습니다! ${clearedRounds}라운드를 ${playSeconds}초 만에 통과했어요. 기록은 이 브라우저에만 저장됩니다.`
                : timeout
                  ? `${reachedLength}개 순서를 따라 누르는 도중 입력 제한 시간을 넘겼습니다. 완성한 최고 순서는 ${maxLength}개예요. 기록은 이 브라우저에만 저장됩니다.`
                  : `${reachedLength}개 순서에서 패드를 잘못 눌러 끝났습니다. 완성한 최고 순서는 ${maxLength}개예요. 기록은 이 브라우저에만 저장됩니다.`}
            </Text>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <Button
              onClick={() => router.push("/simon-pattern")}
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
                      {record.maxLength}개
                      <span className="ml-1 text-xs text-gray-500">
                        ({record.perfect ? "완주" : `도전 ${record.reachedLength}개`})
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <Text className="mt-3 text-xs text-gray-500">최고 기록: {bestLength}개</Text>
          </div>

          <div className="mt-6 flex justify-center gap-4 text-sm text-gray-400">
            <Link href="/simon-pattern" className="hover:text-white">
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
