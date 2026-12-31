import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@organisms/JsonLd";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import { CONTACT_EMAIL, SITE_URL } from "../../lib/site";

export const metadata: Metadata = {
  title: "이용약관",
  description:
    "스피드 게임 서비스 이용약관입니다. 서비스 내용, 이용자의 이용, 지적재산권, 기록과 측정값의 성격, 광고, 금지 행위, 책임의 한계, 약관 변경을 안내합니다.",
  alternates: {
    canonical: `${SITE_URL}/terms`,
  },
  openGraph: {
    title: "이용약관 | 스피드 게임",
    description:
      "스피드 게임 서비스 이용약관: 서비스 내용, 지적재산권, 측정값의 성격, 광고, 책임의 한계를 안내합니다.",
    url: `${SITE_URL}/terms`,
    siteName: "스피드 게임",
    type: "website",
    locale: "ko_KR",
    images: [
      {
        url: "/og-number-touch.jpg",
        width: 800,
        height: 800,
        alt: "스피드 게임 이용약관",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "이용약관 | 스피드 게임",
    description:
      "스피드 게임 서비스 이용약관: 서비스 내용, 지적재산권, 측정값의 성격, 광고, 책임의 한계를 안내합니다.",
    images: ["/og-number-touch.jpg"],
  },
};

const sectionTitleClass = "text-xl font-bold mb-3";
const bodyClass = "text-sm leading-6 text-gray-300";
const listClass = "mt-2 space-y-1.5 pl-5 list-disc text-sm leading-6 text-gray-300";
const linkClass = "text-blue-400 underline underline-offset-2 hover:text-blue-300";

export default function TermsPage() {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "홈", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "이용약관", item: `${SITE_URL}/terms` },
    ],
  };

  return (
    <div>
      <JsonLd data={breadcrumbJsonLd} />

      <section className="bg-blue-900 text-center py-8 px-4">
        <nav aria-label="breadcrumb" className="mb-3 text-xs text-blue-200">
          <Link href="/" className="hover:text-white underline underline-offset-2">
            홈
          </Link>
          <span className="mx-1.5">/</span>
          <span>이용약관</span>
        </nav>
        <Heading level={1} className="text-4xl font-bold mb-3">
          이용약관
        </Heading>
        <Text className="text-lg text-blue-100">Terms of Service</Text>
      </section>

      <section className="bg-black py-12">
        <div className="mx-auto max-w-2xl px-4 text-left">
          <Text className={`${bodyClass} mb-8`}>
            본 약관은 <strong className="text-white">스피드 게임</strong>(이하 &ldquo;본 사이트&rdquo;,{" "}
            {SITE_URL})이 제공하는 무료 미니게임 서비스의 이용 조건과 절차를 정합니다. 본 사이트를
            이용하면 아래 내용에 동의한 것으로 봅니다.
          </Text>

          <div className="space-y-10">
            <div>
              <Heading level={2} className={sectionTitleClass}>
                1. 서비스의 내용
              </Heading>
              <Text className={bodyClass}>
                본 사이트는 회원가입 없이 브라우저에서 바로 즐길 수 있는 무료 미니게임 15종과
                게임 가이드, 자주 묻는 질문 같은 정보 콘텐츠를 제공합니다. 서비스는 별도의 가입
                절차나 이용료 없이 이용할 수 있습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                2. 약관의 효력과 변경
              </Heading>
              <Text className={bodyClass}>
                본 약관은 본 페이지에 게시함으로써 효력이 발생합니다. 서비스 내용이나 운영 방식이
                바뀌면 약관을 개정할 수 있으며, 변경된 약관은 본 페이지에 게시한 날부터 적용됩니다.
                중요한 변경은 시행일을 함께 표시합니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                3. 이용자의 이용
              </Heading>
              <Text className={bodyClass}>
                이용자는 본 사이트의 게임과 콘텐츠를 개인적이고 비상업적인 용도로 자유롭게 즐길 수
                있습니다. 사이트의 게임 규칙과 화면을 그대로 복제해 다른 서비스로 운영하거나
                자동화 프로그램으로 기록을 조작하는 행위는 허용되지 않습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                4. 지적재산권
              </Heading>
              <Text className={bodyClass}>
                본 사이트의 게임 코드, 디자인, 문구, 가이드 등 콘텐츠에 대한 권리는 스피드 게임
                운영자에게 있습니다. 사적인 공유나 인용은 출처를 밝혀 자유롭게 할 수 있지만, 콘텐츠
                전체를 복제하거나 상업적으로 재배포하려면 운영자의 사전 허락을 받아야 합니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                5. 게임 기록과 측정값의 성격
              </Heading>
              <ul className={listClass}>
                <li>
                  게임 점수와 최고 기록은 서버가 아닌 이용자의 브라우저(localStorage)에만 저장되며,
                  브라우저 데이터를 삭제하면 함께 사라집니다.
                </li>
                <li>
                  화면에 표시되는 기록·등급·반응 속도는 재미와 참고를 위한 값으로, 의학적·심리학적
                  진단이나 공인된 측정을 의미하지 않습니다.
                </li>
                <li>
                  같은 이용자라도 기기의 주사율·터치 지연·브라우저 상태와 컨디션에 따라 기록이
                  달라질 수 있습니다.
                </li>
              </ul>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                6. 광고
              </Heading>
              <Text className={bodyClass}>
                본 사이트는 무료로 운영되기 위해 Google AdSense, 카카오 애드핏 등 제3자 광고를
                화면에 게재합니다. 광고의 내용과 링크는 해당 광고 사업자와 광고주가 제공하며, 본
                사이트는 광고를 통한 외부 거래에 관여하지 않습니다. 쿠키와 맞춤형 광고에 관한 내용은{" "}
                <Link href="/privacy" className={linkClass}>
                  개인정보처리방침
                </Link>
                에서 확인할 수 있습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                7. 금지 행위
              </Heading>
              <Text className={bodyClass}>이용자는 다음 행위를 해서는 안 됩니다.</Text>
              <ul className={listClass}>
                <li>자동화 프로그램이나 매크로로 게임 기록을 조작하는 행위</li>
                <li>서비스의 정상적인 운영을 방해하거나 서버·네트워크에 과도한 부하를 주는 행위</li>
                <li>사이트의 콘텐츠를 무단으로 복제·수정·재배포하는 행위</li>
                <li>광고를 부정한 방법으로 클릭하거나 광고 노출을 인위적으로 늘리는 행위</li>
                <li>관련 법령이나 공공질서에 위반되는 행위</li>
              </ul>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                8. 서비스의 변경·중단
              </Heading>
              <Text className={bodyClass}>
                본 사이트는 사정에 따라 게임이나 기능을 추가·수정·중단할 수 있습니다. 서비스는
                별도의 사전 예고 없이 일시적으로 중단되거나 종료될 수 있으며, 무료로 제공되는
                서비스에 대해 운영자는 별도의 보상을 지급하지 않습니다.
              </Text>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                9. 책임의 한계
              </Heading>
              <ul className={listClass}>
                <li>
                  본 사이트는 이용자가 브라우저에 저장한 기록의 보존을 보장하지 않습니다. 기기
                  변경, 브라우저 초기화, 저장 공간 부족 등으로 기록이 사라져도 운영자는 책임을 지지
                  않습니다.
                </li>
                <li>
                  게임의 측정값이나 가이드의 내용은 참고 자료이며, 이를 근거로 한 결정이나 결과에
                  대해 운영자는 책임을 지지 않습니다.
                </li>
                <li>
                  사이트에 연결된 외부 사이트나 광고의 내용, 거래에 대해서는 해당 사업자가
                  책임을 집니다.
                </li>
              </ul>
            </div>

            <div>
              <Heading level={2} className={sectionTitleClass}>
                10. 준거법 및 문의
              </Heading>
              <Text className={bodyClass}>
                본 약관은 대한민국 법령에 따라 해석되며, 서비스 이용과 관련한 문의는 아래로 연락해
                주시기 바랍니다.
              </Text>
              <ul className={`${listClass} list-none pl-0`}>
                <li>운영자: 스피드 게임 운영자</li>
                <li>
                  이메일:{" "}
                  <a className={linkClass} href={`mailto:${CONTACT_EMAIL}`}>
                    {CONTACT_EMAIL}
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-t border-gray-800 pt-6">
              <Text className="text-sm text-gray-400">
                본 이용약관은 <strong className="text-gray-200">2026년 12월 31일</strong>부터
                시행합니다.
              </Text>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
