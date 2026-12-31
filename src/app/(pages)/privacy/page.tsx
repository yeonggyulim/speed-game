import type { Metadata } from "next";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";

const SITE_URL = "https://speed-game-test.netlify.app";

export const metadata: Metadata = {
  title: "개인정보처리방침",
  description:
    "스피드 게임의 개인정보처리방침입니다. 수집하는 정보, 쿠키와 Google Analytics·Google AdSense·카카오 애드핏 사용, 맞춤형 광고 해제 방법을 안내합니다.",
  alternates: {
    canonical: `${SITE_URL}/privacy`,
  },
  openGraph: {
    title: "개인정보처리방침 | 스피드 게임",
    description:
      "스피드 게임이 수집하는 정보와 쿠키, 광고 서비스 이용, 맞춤형 광고 해제 방법을 안내합니다.",
    url: `${SITE_URL}/privacy`,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-touch.jpg",
        width: 800,
        height: 800,
        alt: "스피드 게임 개인정보처리방침",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "개인정보처리방침 | 스피드 게임",
    description:
      "스피드 게임이 수집하는 정보와 쿠키, 광고 서비스 이용, 맞춤형 광고 해제 방법을 안내합니다.",
    images: ["/og-number-touch.jpg"],
  },
};

const sectionTitleClass = "text-xl font-bold mb-3";
const bodyClass = "text-sm leading-6 text-gray-300";
const listClass = "mt-2 space-y-1.5 pl-5 list-disc text-sm leading-6 text-gray-300";
const linkClass = "text-blue-400 underline underline-offset-2 hover:text-blue-300";

export default function Privacy() {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          개인정보처리방침
        </Heading>
        <Text className="text-2xl mb-6">Privacy Policy</Text>
      </section>

      <section className="bg-black py-12">
        <div className="mx-auto max-w-2xl px-4 text-left">
          <Text className={`${bodyClass} mb-8`}>
            <strong className="text-white">스피드 게임</strong>(이하 &ldquo;본 사이트&rdquo;,{" "}
            {SITE_URL})은 방문자의 개인정보를 소중하게 생각하며, 「개인정보 보호법」 등 관련 법령을
            준수하기 위해 다음과 같이 개인정보처리방침을 공개합니다. 본 사이트는 회원가입 절차가
            없으며, 방문자가 이름·주민등록번호·주소·전화번호 등 개인을 식별할 수 있는 정보를 직접
            입력하는 기능을 운영하지 않습니다.
          </Text>

          <div className="space-y-10">
            <div>
              <Heading level={2} className={sectionTitleClass}>
                1. 수집·이용하는 정보
              </Heading>
              <Text className={bodyClass}>
                본 사이트는 게임 제공, 방문 통계, 광고 게재를 위해 아래와 같은 정보를 쿠키 및 접속
                기록의 형태로 수집·이용합니다.
              </Text>
              <div className="mt-3 overflow-x-auto">
                <table className="w-full border-collapse text-left text-sm text-gray-300">
                  <thead>
                    <tr className="border-b border-gray-700 text-gray-200">
                      <th className="py-2 pr-3 font-bold">구분</th>
                      <th className="py-2 pr-3 font-bold">수집 항목</th>
                      <th className="py-2 pr-3 font-bold">이용 목적</th>
                      <th className="py-2 font-bold">수집 주체</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-800 align-top">
                      <td className="py-2 pr-3">방문 통계</td>
                      <td className="py-2 pr-3">
                        쿠키, 비식별 접속 로그(방문 페이지, 유입 경로, 체류 시간, 브라우저·기기
                        정보, 대략적인 접속 지역)
                      </td>
                      <td className="py-2 pr-3">방문자 수·게임 이용 현황 파악, 사이트 운영 개선</td>
                      <td className="py-2">Google Analytics 4 (Google LLC)</td>
                    </tr>
                    <tr className="border-b border-gray-800 align-top">
                      <td className="py-2 pr-3">광고 게재</td>
                      <td className="py-2 pr-3">쿠키(광고 식별자), 광고 노출·클릭 기록</td>
                      <td className="py-2 pr-3">
                        Google AdSense·카카오 애드핏 광고 게재, 맞춤형 광고 제공, 광고 성과 측정
                      </td>
                      <td className="py-2">Google LLC, 주식회사 카카오</td>
                    </tr>
                    <tr className="align-top">
                      <td className="py-2 pr-3">게임 기록</td>
                      <td className="py-2 pr-3">
                        게임 점수·오차·시도 횟수, 기록 저장 시각
                      </td>
                      <td className="py-2 pr-3">
                        최고 기록·최근 기록 표시 등 게임 기능 제공
                      </td>
                      <td className="py-2">방문자 본인의 브라우저(localStorage)</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <ul className={listClass}>
                <li>
                  게임 기록은 서버로 전송되지 않고 방문자의 브라우저 저장소(localStorage)에만
                  저장됩니다. 브라우저 데이터를 삭제하면 함께 사라지며, 본 사이트 운영자는 이를
                  열람할 수 없습니다.
                </li>
                <li>
                  위 정보는 특정 개인을 직접 식별하는 데 사용되지 않으며, 본 사이트 운영자는 개별
                  방문자를 알아볼 수 있는 형태로 보관하지 않습니다.
                </li>
                <li>
                  본 사이트는 위 목적 외에 방문자의 정보를 이용하지 않으며, 수집한 정보를 판매하지
                  않습니다.
                </li>
              </ul>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                2. 쿠키의 사용
              </Heading>
              <Text className={bodyClass}>
                쿠키는 웹사이트가 방문자의 브라우저에 저장하는 작은 텍스트 파일입니다. 본 사이트는
                다음 목적으로 쿠키를 사용합니다.
              </Text>
              <ul className={listClass}>
                <li>
                  <strong className="text-gray-200">Google Analytics 4</strong>{" "}
                  (<code className="text-gray-200">G-QYNCFZY3CS</code>): 방문 수와 게임 이용 행태를
                  통계적으로 분석하기 위한 쿠키
                </li>
                <li>
                  <strong className="text-gray-200">Google AdSense</strong> (
                  <code className="text-gray-200">pub-9862498556434831</code>): 광고 게재, 관심사
                  기반 맞춤형 광고 제공, 광고 노출 빈도 조절을 위한 쿠키
                </li>
                <li>
                  <strong className="text-gray-200">카카오 애드핏</strong> (
                  <code className="text-gray-200">DAN-XI4UCXwYoHpb14m6</code>): 하단 광고 영역의
                  광고 게재와 노출 측정을 위한 쿠키
                </li>
                <li>
                  <strong className="text-gray-200">DoubleClick DART 쿠키</strong>: Google이 본
                  사이트 및 인터넷의 다른 사이트 방문 기록을 바탕으로 맞춤형 광고를 표시하기 위해
                  사용하는 쿠키
                </li>
              </ul>
              <Text className={`${bodyClass} mt-3`}>
                Google은 광고 파트너로서 쿠키를 사용하여 본 사이트 방문자의 이전 방문 기록에 기반한
                광고를 게재할 수 있습니다. Google의 광고 쿠키 사용에 대한 자세한 내용은{" "}
                <a
                  className={linkClass}
                  href="https://policies.google.com/technologies/ads?hl=ko"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Google 광고 정책
                </a>
                에서 확인할 수 있습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                3. 쿠키 저장 거부 및 맞춤형 광고 해제 방법
              </Heading>
              <Text className={bodyClass}>
                방문자는 쿠키 저장을 거부하거나 맞춤형 광고 수신을 해제할 수 있습니다. 쿠키를
                차단하면 게임 기록 저장이나 일부 통계·광고 기능이 정상적으로 동작하지 않을 수
                있습니다.
              </Text>
              <ul className={listClass}>
                <li>
                  <strong className="text-gray-200">브라우저에서 쿠키 차단·삭제</strong>: 사용하는
                  브라우저 설정에서 쿠키 허용 여부를 변경하거나 저장된 쿠키를 삭제할 수 있습니다.
                  <ul className="mt-1 space-y-1 pl-5 list-[circle] text-gray-400">
                    <li>Chrome: 설정 → 개인정보 및 보안 → 서드 파티 쿠키</li>
                    <li>Safari: 설정 → 개인정보 보호 → 쿠키 및 웹사이트 데이터 차단</li>
                    <li>Edge: 설정 → 쿠키 및 사이트 권한 → 쿠키 및 사이트 데이터 관리</li>
                  </ul>
                </li>
                <li>
                  <strong className="text-gray-200">Google 맞춤형 광고 해제</strong>:{" "}
                  <a
                    className={linkClass}
                    href="https://adssettings.google.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google 광고 설정
                  </a>
                  에서 맞춤형 광고 사용을 끌 수 있습니다. 해제하면 관심사 기반이 아닌 비개인화
                  광고가 표시될 수 있습니다. Google 계정에 로그인하지 않은 상태라면{" "}
                  <a
                    className={linkClass}
                    href="https://www.aboutads.info/choices/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.aboutads.info
                  </a>
                  에서 Google을 비롯한 광고 사업자의 맞춤형 광고 쿠키를 한 번에 거부할 수 있습니다.
                </li>
                <li>
                  <strong className="text-gray-200">Google Analytics 수집 거부</strong>:{" "}
                  <a
                    className={linkClass}
                    href="https://tools.google.com/dlpage/gaoptout"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Google Analytics 차단 브라우저 부가기능
                  </a>
                  을 설치하면 본 사이트를 포함한 사이트의 방문 정보가 Google Analytics에 전송되는
                  것을 막을 수 있습니다.
                </li>
              </ul>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                4. 개인정보의 보유 및 이용 기간
              </Heading>
              <Text className={bodyClass}>
                본 사이트는 방문자의 개인정보를 서버에 별도로 저장·보관하지 않습니다. 게임 기록은
                방문자의 브라우저에만 남으며 브라우저 데이터 삭제 시 즉시 사라집니다. 통계 및 광고
                목적으로 생성된 쿠키는 각 브라우저의 저장 기간 또는 Google·카카오의 정책에 따라
                보관되며, 방문자가 브라우저에서 직접 삭제할 수 있습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                5. 개인정보의 제3자 제공 및 처리 위탁
              </Heading>
              <Text className={bodyClass}>
                본 사이트는 방문자의 개인정보를 제3자에게 판매하거나 제공하지 않습니다. 다만 방문
                통계와 광고 게재를 위해 아래 서비스가 쿠키 등을 통해 정보를 처리합니다. 해당
                정보의 처리는 각 사업자의 개인정보처리방침을 따릅니다.
              </Text>
              <ul className={listClass}>
                <li>Google LLC — Google Analytics 4, Google AdSense</li>
                <li>주식회사 카카오 — 카카오 애드핏</li>
              </ul>
              <ul className={`${listClass} list-none pl-0`}>
                <li>
                  Google 개인정보처리방침:{" "}
                  <a
                    className={linkClass}
                    href="https://policies.google.com/privacy?hl=ko"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://policies.google.com/privacy?hl=ko
                  </a>
                </li>
                <li>
                  카카오 개인정보처리방침:{" "}
                  <a
                    className={linkClass}
                    href="https://www.kakao.com/policy/privacy?lang=ko"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    https://www.kakao.com/policy/privacy?lang=ko
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                6. 방문자의 권리
              </Heading>
              <Text className={bodyClass}>
                방문자는 언제든지 자신의 브라우저에 저장된 쿠키와 게임 기록을 확인·삭제하거나 저장을
                거부할 수 있고, 위 3항의 방법으로 맞춤형 광고 수신을 거부할 수 있습니다. 개인정보와
                관련한 열람·삭제·처리 정지를 원하시면 아래 문의처로 연락해 주시기 바랍니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                7. 만 14세 미만 아동의 개인정보
              </Heading>
              <Text className={bodyClass}>
                본 사이트는 만 14세 미만 아동을 대상으로 하지 않으며, 아동으로부터 개인정보를
                의도적으로 수집하지 않습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                8. 개인정보 보호를 위한 조치
              </Heading>
              <Text className={bodyClass}>
                본 사이트는 정적 사이트 호스팅(Netlify)을 통해 운영되며, 방문자가 입력한 개인정보를
                서버에 저장하지 않습니다. 사이트 운영에 필요한 계정은 2단계 인증 등 안전한 방법으로
                관리하고 있습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                9. 개인정보처리방침의 변경
              </Heading>
              <Text className={bodyClass}>
                본 방침의 내용이 추가·삭제·수정될 경우, 변경 사항을 본 페이지에 게시하여 방문자가
                쉽게 확인할 수 있도록 합니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                10. 문의처
              </Heading>
              <Text className={bodyClass}>
                본 사이트의 개인정보 처리와 관련한 문의, 불만, 열람·삭제 요청은 아래로 연락해 주시기
                바랍니다.
              </Text>
              <ul className={`${listClass} list-none pl-0`}>
                <li>운영자: 스피드 게임 운영자</li>
                <li>
                  이메일:{" "}
                  <a className={linkClass} href="mailto:scv0128@gmail.com">
                    scv0128@gmail.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-800 pt-6">
              <Text className="text-sm text-gray-400">
                본 개인정보처리방침은 <strong className="text-gray-200">2026년 12월 5일</strong>
                부터 시행합니다. (최종 확인 2026년 12월 31일)
              </Text>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
