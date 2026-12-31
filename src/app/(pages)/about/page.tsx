import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@organisms/JsonLd";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import { CONTACT_EMAIL, GAMES, SITE_NAME, SITE_URL } from "../../lib/site";

export const metadata: Metadata = {
  title: "사이트 소개",
  description:
    "스피드 게임은 회원가입 없이 브라우저에서 즐기는 무료 미니게임 15종 모음입니다. 사이트의 목적, 게임 구성, 기록 저장 방식과 운영 원칙, 업데이트 내역을 안내합니다.",
  alternates: {
    canonical: `${SITE_URL}/about`,
  },
  openGraph: {
    title: "사이트 소개 | 스피드 게임",
    description:
      "스피드 게임의 목적, 15종 게임 구성, 기록 저장 방식과 운영 원칙, 업데이트 내역을 안내합니다.",
    url: `${SITE_URL}/about`,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-touch.jpg",
        width: 800,
        height: 800,
        alt: "스피드 게임",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "사이트 소개 | 스피드 게임",
    description:
      "스피드 게임의 목적, 15종 게임 구성, 기록 저장 방식과 운영 원칙을 안내합니다.",
    images: ["/og-number-touch.jpg"],
  },
};

const sectionTitleClass = "text-xl font-bold mb-3";
const bodyClass = "text-sm leading-6 text-gray-300";
const listClass = "mt-2 space-y-1.5 pl-5 list-disc text-sm leading-6 text-gray-300";
const linkClass = "text-blue-400 underline underline-offset-2 hover:text-blue-300";

export default function AboutPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "스피드 게임 소개",
    description:
      "스피드 게임은 회원가입 없이 브라우저에서 즐기는 무료 미니게임 15종 모음입니다.",
    url: `${SITE_URL}/about`,
    inLanguage: "ko",
    isPartOf: {
      "@type": "WebSite",
      name: SITE_NAME,
      url: SITE_URL,
    },
    mainEntity: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      email: CONTACT_EMAIL,
    },
  };

  return (
    <div>
      <JsonLd data={aboutJsonLd} />

      <section className="bg-blue-900 text-center py-8 px-4">
        <nav aria-label="breadcrumb" className="mb-3 text-xs text-blue-200">
          <Link href="/" className="hover:text-white underline underline-offset-2">
            홈
          </Link>
          <span className="mx-1.5">/</span>
          <span>사이트 소개</span>
        </nav>
        <Heading level={1} className="text-4xl font-bold mb-3">
          사이트 소개
        </Heading>
        <Text className="text-lg text-blue-100">스피드 게임은 이런 곳입니다</Text>
      </section>

      <section className="bg-black py-12">
        <div className="mx-auto max-w-2xl px-4 text-left">
          <Text className={`${bodyClass} mb-8`}>
            <strong className="text-white">스피드 게임</strong>(Speed Game)은 회원가입이나 앱 설치
            없이 브라우저에서 바로 즐기는 무료 미니게임 모음입니다. 반응 속도, 순간 판단, 시간
            감각, 기억력, 손가락 속도처럼 일상에서 재미로 재 볼 수 있는 능력들을 15종의 짧은
            게임으로 만들었습니다. 한 판이 10~45초면 끝나 이동 중이나 짧은 휴식 시간에도 부담
            없이 도전할 수 있습니다.
          </Text>

          <div className="space-y-10">
            <div>
              <Heading level={2} className={sectionTitleClass}>
                무엇을 위한 사이트인가
              </Heading>
              <Text className={bodyClass}>
                목표는 단순합니다. 누구나 부담 없이 자기 기록을 재 보고, 친구와 비교하고, 조금씩
                나아지는 재미를 느끼는 것입니다. 각 게임은 하나의 능력에 집중하도록 규칙을 단순하게
                만들었고, 결과 화면에서 등급과 기록을 보여 줍니다. 게임마다 어떤 능력을 재는지와
                기록을 올리는 방법은{" "}
                <Link href="/guides" className={linkClass}>
                  게임 가이드
                </Link>
                에서 자세히 다룹니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                15종 게임 한눈에 보기
              </Heading>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm text-gray-300">
                  <thead>
                    <tr className="border-b border-gray-700 text-gray-200">
                      <th className="py-2 pr-3 font-bold">게임</th>
                      <th className="py-2 pr-3 font-bold">분류</th>
                      <th className="py-2 pr-3 font-bold">한 판 시간</th>
                      <th className="py-2 font-bold">재는 것</th>
                    </tr>
                  </thead>
                  <tbody>
                    {GAMES.map((game) => (
                      <tr key={game.slug} className="border-b border-gray-800 align-top">
                        <td className="py-2 pr-3">
                          <Link href={game.path} className={linkClass}>
                            {game.name}
                          </Link>
                        </td>
                        <td className="py-2 pr-3">{game.category}</td>
                        <td className="py-2 pr-3 whitespace-nowrap">{game.duration}</td>
                        <td className="py-2">{game.summary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                기록은 내 브라우저에만 남습니다
              </Heading>
              <Text className={bodyClass}>
                회원가입이 없고, 이름·전화번호·주소 같은 개인정보를 입력받지 않습니다. 게임
                점수와 최고 기록은 서버가 아니라 방문자의 브라우저 저장소(localStorage)에만
                저장됩니다. 그래서 사이트 운영자는 개인의 기록을 볼 수 없고, 브라우저 데이터를
                지우면 기록도 함께 사라집니다. 다른 기기나 다른 브라우저에서는 기록이 이어지지
                않습니다.
              </Text>
              <ul className={listClass}>
                <li>게임 기록: 브라우저 localStorage에만 저장 (서버 전송 없음)</li>
                <li>
                  방문 통계와 광고: Google Analytics 4, Google AdSense, 카카오 애드핏의 쿠키로
                  처리됩니다. 자세한 내용은{" "}
                  <Link href="/privacy" className={linkClass}>
                    개인정보처리방침
                  </Link>
                  에 있습니다.
                </li>
              </ul>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                측정값에 대해 알아 둘 점
              </Heading>
              <Text className={bodyClass}>
                이 사이트의 점수와 등급은 재미와 참고를 위한 값입니다. 의학적 진단이나 인지 능력
                검사가 아니며, 같은 사람도 기기의 주사율·터치 지연·브라우저 상태와 컨디션에 따라
                기록이 달라집니다. 기기가 다른 사람과 숫자를 그대로 비교하기보다 같은 조건에서
                자신의 기록이 어떻게 변하는지 보는 편이 의미 있습니다. 이 내용은{" "}
                <Link href="/guides/mobile-vs-pc-fair-benchmark" className={linkClass}>
                  모바일과 PC 기록을 공정하게 비교하는 방법
                </Link>
                에서 자세히 설명합니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                운영과 광고
              </Heading>
              <Text className={bodyClass}>
                스피드 게임은 개인이 운영하는 무료 사이트이며, 운영 비용은 화면에 표시되는
                Google AdSense와 카카오 애드핏 광고로 충당합니다. 광고는 게임 플레이를 방해하지
                않는 위치에만 배치하며, 광고를 눌러 달라고 요청하지 않습니다. 사이트 운영에 관한
                문의는{" "}
                <Link href="/contact" className={linkClass}>
                  문의하기
                </Link>{" "}
                페이지를 참고해 주세요.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                업데이트 내역
              </Heading>
              <ul className={listClass}>
                <li>
                  <strong className="text-gray-200">2026-12-31</strong> — 게임 가이드 5편, 사이트
                  소개·자주 묻는 질문·문의하기·이용약관 페이지 추가. 15개 게임 페이지의 메타데이터와
                  내부 링크 정비.
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-17</strong> — 사이먼 패턴 기억 추가
                  (15종 완성)
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-16</strong> — 기억의 카드 짝맞추기 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-15</strong> — 암산 연산 러시 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-14</strong> — 화살표 러시 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-13</strong> — 두더지 스피드 잡기 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-12</strong> — 절대 색감 테스트 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-11</strong> — 청개구리 가위바위보 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-10</strong> — 리듬 박자 챌린지 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-09</strong> — 10초 광클 챌린지 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-08</strong> — 스피드 타겟 터치 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-07</strong> — 순간 숫자 암기 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-06</strong> — 색깔 스트룹 테스트 추가
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-05</strong> — 10초 감각 테스트 추가,
                  개인정보처리방침 공개
                </li>
                <li>
                  <strong className="text-gray-200">2026-12-04</strong> — 1 to 25 스피드 터치,
                  반응 속도 테스트로 사이트 시작
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-800 pt-6">
              <Text className="text-sm text-gray-400">
                운영: 스피드 게임 운영자 · 문의:{" "}
                <a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </Text>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
