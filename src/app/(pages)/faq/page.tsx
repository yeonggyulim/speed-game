import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@organisms/JsonLd";
import { CONTACT_EMAIL, SITE_URL } from "../../lib/site";

export const metadata: Metadata = {
  title: "자주 묻는 질문",
  description:
    "스피드 게임 이용 중 자주 나오는 질문 15개와 답변을 모았습니다. 무료 이용, 기록 저장 위치, 등급 기준, 반응 속도 100ms 이하 기록, 모바일 조작, 소리, 광고, 개인정보를 안내합니다.",
  alternates: {
    canonical: `${SITE_URL}/faq`,
  },
  openGraph: {
    title: "자주 묻는 질문 | 스피드 게임",
    description:
      "무료 이용, 기록 저장 위치, 등급 기준, 모바일 조작, 소리, 광고, 개인정보에 대한 자주 묻는 질문 15개와 답변입니다.",
    url: `${SITE_URL}/faq`,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-touch.jpg",
        width: 800,
        height: 800,
        alt: "스피드 게임 자주 묻는 질문",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "자주 묻는 질문 | 스피드 게임",
    description:
      "무료 이용, 기록 저장 위치, 등급 기준, 모바일 조작, 소리, 광고, 개인정보에 대한 자주 묻는 질문 15개와 답변입니다.",
    images: ["/og-number-touch.jpg"],
  },
};

interface FaqItem {
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    question: "스피드 게임은 무료인가요? 회원가입이 필요한가요?",
    answer:
      "모든 게임을 무료로 즐길 수 있고 회원가입이나 로그인, 앱 설치는 필요 없습니다. 브라우저에서 주소만 열면 바로 시작됩니다. 사이트는 화면에 표시되는 광고 수익으로 운영됩니다.",
  },
  {
    question: "게임은 모두 몇 종이고, 한 판에 얼마나 걸리나요?",
    answer:
      "15종입니다. 반응 속도 테스트, 1 to 25 스피드 터치, 10초 감각 테스트, 색깔 스트룹 테스트, 순간 숫자 암기, 스피드 타겟 터치, 10초 광클 챌린지, 리듬 박자 챌린지, 청개구리 가위바위보, 절대 색감 테스트, 두더지 스피드 잡기, 화살표 러시, 암산 연산 러시, 기억의 카드 짝맞추기, 사이먼 패턴 기억입니다. 한 판은 대개 10~45초면 끝나고, 몇 번 이어서 하면 1분을 넘기는 게임도 있습니다.",
  },
  {
    question: "기록은 어디에 저장되나요? 다른 기기에서도 이어지나요?",
    answer:
      "점수와 최고 기록은 서버가 아니라 지금 쓰는 브라우저의 저장소(localStorage)에만 저장됩니다. 그래서 다른 기기나 다른 브라우저에서 열면 기록이 이어지지 않고, 처음부터 새로 쌓입니다. 운영자도 개인의 기록을 볼 수 없습니다.",
  },
  {
    question: "최고 기록이 갑자기 사라졌어요. 왜 그런가요?",
    answer:
      "브라우저의 방문 기록·캐시·사이트 데이터를 삭제했거나, 시크릿(비공개) 모드로 접속했거나, 다른 브라우저·기기로 열었을 때 기록이 사라진 것처럼 보일 수 있습니다. 브라우저 설정에서 쿠키와 사이트 데이터가 차단되어 있으면 기록이 저장되지 않으니, 이 사이트에 대한 사이트 데이터 저장을 허용해 주세요.",
  },
  {
    question: "등급(S~D)은 어떻게 정해지나요?",
    answer:
      "게임마다 점수·시간·개수 기준이 다릅니다. 메인 페이지의 ‘등급 기준 한눈에 보기’ 표와 각 게임 페이지에서 S·A·B·C·D 경계를 확인할 수 있습니다. 반응 속도 테스트는 등급 대신 3회 평균 밀리초(ms)를 보여 줍니다. 게임 밸런스 조정에 따라 기준은 바뀔 수 있습니다.",
  },
  {
    question: "반응 속도가 100ms 이하로 나오는데 정상인가요?",
    answer:
      "사람이 자극을 보고 판단해 누르기까지는 보통 150ms 이상이 걸리므로, 100ms 이하 기록은 대부분 신호가 뜨기 직전에 미리 누른 예측이나 기기 타이밍의 영향입니다. 반응 속도 테스트는 2~3초 사이 무작위로 기다렸다가 신호를 띄우고, 빨간색일 때 미리 누르면 그 판을 무효로 처리합니다. 한 판의 최고 기록보다 3회 평균을 보세요.",
  },
  {
    question: "모바일에서도 할 수 있나요? PC에서는 어떤 키를 쓰나요?",
    answer:
      "모든 게임을 휴대폰과 PC에서 똑같이 즐길 수 있습니다. PC에서는 방향키나 W·A·S·D(화살표 러시, 카드 짝맞추기), 숫자키 1~4(스트룹, 암산, 사이먼 패턴), 스페이스바(광클, 리듬) 등을 씁니다. 각 게임 페이지 아래의 ‘조작 방법’에 해당 게임의 키가 정리되어 있습니다.",
  },
  {
    question: "리듬 박자 챌린지에서 소리가 나지 않아요.",
    answer:
      "게임 화면의 소리 버튼이 켜져 있는지 확인해 주세요. 브라우저는 사용자가 화면을 한 번 누르기 전에는 소리를 내지 못하는 경우가 있어, 게임을 시작하면 소리가 켜집니다. 휴대폰이 무음 모드이거나 미디어 음량이 0이면 들리지 않으니 음량도 확인해 주세요. 블루투스 이어폰은 소리가 늦게 도착해 판정이 밀릴 수 있으니 스피커나 유선 이어폰을 권합니다.",
  },
  {
    question: "친구와 기록을 비교하고 싶어요. 어떻게 공유하나요?",
    answer:
      "게임이 끝난 결과 화면의 공유 버튼으로 카카오톡이나 링크를 통해 기록을 보낼 수 있습니다. 받은 사람이 링크를 열면 같은 게임을 할 수 있습니다. 기기가 다르면 주사율이나 터치 지연 때문에 기록 차이가 날 수 있으니, 가능하면 같은 기기나 비슷한 조건에서 겨뤄 보세요.",
  },
  {
    question: "개인정보를 수집하거나 저장하나요?",
    answer:
      "회원가입 절차가 없고 이름·전화번호·주소 같은 개인정보를 입력받지 않습니다. 게임 기록은 브라우저에만 남습니다. 방문 통계와 광고를 위해 Google Analytics 4, Google AdSense, 카카오 애드핏의 쿠키가 사용되며, 거부 방법은 개인정보처리방침에서 안내합니다.",
  },
  {
    question: "광고가 화면을 가리거나 잘못 눌렀어요.",
    answer:
      "화면의 광고는 Google AdSense와 카카오 애드핏이 게재하며, 운영자가 광고 내용을 직접 고르지는 않습니다. 게임 플레이를 가리는 광고나 부적절한 광고를 보셨다면 게임 이름, 화면 위치, 시간을 문의 이메일로 알려 주세요. 광고 노출을 제한하도록 요청하겠습니다.",
  },
  {
    question: "게임이 느리거나 화면이 깨져요.",
    answer:
      "브라우저를 최신 버전으로 업데이트하고, 열려 있는 탭을 줄인 뒤 새로고침해 보세요. 배터리 절약 모드에서는 화면 주사율이 낮아져 기록이 느려질 수 있으니 잠시 꺼 보세요. 그래도 같은 문제가 계속되면 기기와 브라우저 종류, 어느 게임에서 그런지 알려 주시면 확인하겠습니다.",
  },
  {
    question: "버그를 찾았거나 새 게임을 제안하고 싶어요.",
    answer:
      "문의하기 페이지의 이메일로 보내 주세요. 버그는 게임 이름, 기기·운영체제·브라우저, 무슨 일이 있었는지, 가능하면 스크린샷까지 함께 보내 주시면 확인이 빠릅니다. 새 게임 제안도 같은 곳으로 받습니다.",
  },
  {
    question: "결과가 실제 능력과 맞지 않는 것 같아요. 진단 테스트인가요?",
    answer:
      "아니요. 이 사이트의 점수는 재미와 참고를 위한 값이며 의학적·심리학적 진단이 아닙니다. 같은 사람도 수면과 컨디션, 기기 성능, 주변 환경에 따라 기록이 달라집니다. 같은 조건에서 자신의 기록 변화를 보는 용도로 활용해 주세요.",
  },
  {
    question: "사이트는 어떻게 운영되나요? 광고나 제휴 문의는 어디로 하나요?",
    answer:
      "개인이 무료로 운영하며, 운영 비용은 화면의 광고 수익으로 충당합니다. 광고·제휴·협업 문의는 문의하기 페이지의 이메일로 보내 주세요. 모든 문의에 즉시 답변드리기는 어렵지만 순서대로 확인해 답변드립니다.",
  },
];

export default function FaqPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "자주 묻는 질문", item: `${SITE_URL}/faq` },
    ],
  };

  return (
    <div>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />

      <section className="bg-blue-900 text-center py-8 px-4">
        <nav aria-label="breadcrumb" className="mb-3 text-xs text-blue-200">
          <Link href="/" className="hover:text-white underline underline-offset-2">
            홈
          </Link>
          <span className="mx-1.5">/</span>
          <span>자주 묻는 질문</span>
        </nav>
        <h1 className="mb-3 text-4xl font-bold">자주 묻는 질문</h1>
        <p className="text-lg text-blue-100">FAQ</p>
      </section>

      <section className="bg-black py-12">
        <div className="mx-auto max-w-2xl px-4 text-left">
          <p className="mb-8 text-sm leading-6 text-gray-300">
            스피드 게임을 이용하면서 자주 나오는 질문을 모았습니다. 아래에서 답을 찾지 못했다면{" "}
            <Link
              href="/contact"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              문의하기
            </Link>{" "}
            페이지의 이메일(
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              {CONTACT_EMAIL}
            </a>
            )로 연락해 주세요.
          </p>

          <div className="space-y-3">
            {FAQ_ITEMS.map((item, index) => (
              <details
                key={item.question}
                className="group rounded-xl border border-gray-800 bg-gray-900/60"
                open={index === 0}
              >
                <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-4 text-left text-sm font-semibold text-white marker:hidden [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="mr-2 text-blue-400">Q{index + 1}.</span>
                    {item.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-gray-500 transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <div className="border-t border-gray-800 px-4 py-4 text-sm leading-6 text-gray-300">
                  {item.answer}
                </div>
              </details>
            ))}
          </div>

          <div className="mt-10 text-sm">
            <Link
              href="/guides"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              게임 가이드
            </Link>
            <span className="mx-2 text-gray-600">·</span>
            <Link
              href="/about"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              사이트 소개
            </Link>
            <span className="mx-2 text-gray-600">·</span>
            <Link
              href="/terms"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              이용약관
            </Link>
            <span className="mx-2 text-gray-600">·</span>
            <Link
              href="/privacy"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              개인정보처리방침
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
