import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import SimonPatternGame from "@organisms/SimonPatternGame";
import {
  MAX_SEQUENCE_LENGTH,
  PADS,
  START_SEQUENCE_LENGTH,
} from "../../lib/simonPattern";

const SimonPatternContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          사이먼 패턴 기억
        </Heading>
        <Text className="text-2xl mb-6">Simon Pattern</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <SimonPatternGame />

        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            2×2로 놓인 네 개의 패드(초록·빨강·노랑·파랑)가 정해진 순서대로 하나씩 켜집니다.
            순서가 모두 끝나면 화면이 &ldquo;따라 누르세요!&rdquo;로 바뀌고, 그때 보여 준
            순서 그대로 패드를 누르면 됩니다. {START_SEQUENCE_LENGTH}개 순서로 시작해 한
            라운드를 완성할 때마다 패드가 하나씩 늘어나고, 틀린 패드를 누르거나 입력 제한
            시간을 넘기면 게임이 끝납니다. {MAX_SEQUENCE_LENGTH}개까지 완성하면 완주예요.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            점수 계산
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              기록은 <strong className="text-gray-200">완성한 가장 긴 순서의 길이</strong>입니다.
              {START_SEQUENCE_LENGTH}개를 완성하면 {START_SEQUENCE_LENGTH}개, 그다음 라운드까지
              마치면 {START_SEQUENCE_LENGTH + 1}개가 됩니다.
            </li>
            <li>
              순서가 길어질수록 패드가 켜지는 시간(500ms → 220ms)과 꺼진 시간(200ms → 90ms)이
              짧아져 점점 빨라집니다.
            </li>
            <li>
              따라 누르는 제한 시간은 순서 길이 × 항목당 시간(약 1.0초 → 0.65초) + 1.2초입니다.
              예를 들어 {START_SEQUENCE_LENGTH}개 순서는 약{" "}
              {(START_SEQUENCE_LENGTH * 1.05 + 1.2).toFixed(1)}초 안에 눌러야 합니다.
            </li>
            <li>틀린 패드를 한 번이라도 누르면 바로 끝나며, 다시 할 때는 처음부터 새 순서로 시작합니다.</li>
            <li>소리를 켜면 패드마다 다른 높이의 음이 나서 귀로도 순서를 기억할 수 있습니다.</li>
          </ul>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준 (완성한 최고 순서 길이)
          </Heading>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">순서 길이</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300 font-bold">S</td>
                <td className="py-2 pr-3">12개 이상</td>
                <td className="py-2">긴 순서를 덩어리로 기억하는 최고의 기억력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400 font-bold">A</td>
                <td className="py-2 pr-3">10개 이상</td>
                <td className="py-2">빠른 템포에서도 버티는 뛰어난 기억력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400 font-bold">B</td>
                <td className="py-2 pr-3">8개 이상</td>
                <td className="py-2">평균 이상의 패턴 기억력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400 font-bold">C</td>
                <td className="py-2 pr-3">6개 이상</td>
                <td className="py-2">제법 긴 순서도 차근차근 기억해 냄</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400 font-bold">D</td>
                <td className="py-2 pr-3">5개 이하</td>
                <td className="py-2">새 게임으로 감을 잡고 한 판 더</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            고득점 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              순서를 하나씩 외우기보다 두세 개씩 묶어 &ldquo;초록-빨강, 노랑-파랑&rdquo;처럼
              덩어리로 기억하면 긴 순서도 버틸 수 있습니다.
            </li>
            <li>
              소리를 켜면 패드마다 다른 높이의 음이 나서 색과 함께 귀로 순서를 구분할 수
              있습니다.
            </li>
            <li>
              손가락을 네 패드 위에 미리 올려두고, 순서를 다 본 뒤에는 망설이지 말고
              차례대로 눌러 제한 시간을 아끼세요.
            </li>
            <li>
              입력 제한 시간은 다음 패드를 누를 때까지가 아니라 그 라운드 전체에 주어집니다.
              본 기억이 흐려지기 전에 빠르게 누르는 편이 좋습니다.
            </li>
            <li>
              패드는 {PADS.map((pad) => pad.name).join("·")} 네 가지이며 같은 패드가 연달아
              나올 수도 있으니 주의하세요.
            </li>
          </ul>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            조작 방법
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>모바일: 패드를 직접 눌러 순서대로 입력</li>
            <li>
              PC: 숫자키 1·2·3·4 또는 Q·W·A·S로 패드 입력 (왼쪽 위 초록 → 오른쪽 위 빨강 →
              왼쪽 아래 노랑 → 오른쪽 아래 파랑)
            </li>
            <li>시작 화면에서 스페이스·엔터로 바로 시작할 수 있습니다.</li>
          </ul>
        </div>
      </section>

      <RelatedContent game="simon-pattern" />
    </div>
  );
};

export default SimonPatternContent;
