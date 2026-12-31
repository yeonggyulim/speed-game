import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import CardMatchGame from "@organisms/CardMatchGame";
import {
  GAME_DURATION_SECONDS,
  MATCH_POINTS,
  MISMATCH_PEEK_MS,
  PAIR_COUNT,
  TIME_BONUS_PER_SECOND,
} from "../../lib/cardMatch";

const CardMatchContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          기억의 카드 짝맞추기
        </Heading>
        <Text className="text-2xl mb-6">Card Match</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <CardMatchGame />

        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            4×4로 놓인 카드 16장에는 같은 과일·채소 그림이 두 장씩, 모두 {PAIR_COUNT}쌍이
            숨어 있습니다. {GAME_DURATION_SECONDS}초 안에 카드를 두 장씩 뒤집어 같은 그림 끼리
            짝을 맞히면 됩니다. 짝이 맞으면 카드가 그대로 남고, 짝이 아니면{" "}
            {(MISMATCH_PEEK_MS / 1000).toFixed(1)}초 동안 보였다가 다시 덮입니다. 제한 시간
            안에 {PAIR_COUNT}쌍을 모두 맞히면 남은 시간이 점수 보너스로 바뀝니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            점수 계산
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>짝을 맞힐 때마다 {MATCH_POINTS}점</li>
            <li>
              {GAME_DURATION_SECONDS}초 안에 {PAIR_COUNT}쌍을 모두 맞히면 남은 시간 1초당{" "}
              {TIME_BONUS_PER_SECOND}점을 더합니다 (10ms당 1점).
            </li>
            <li>
              예: 15초를 남기고 다 맞히면 {PAIR_COUNT * MATCH_POINTS}점 +{" "}
              {15 * TIME_BONUS_PER_SECOND}점 = {(PAIR_COUNT * MATCH_POINTS + 15 * TIME_BONUS_PER_SECOND).toLocaleString()}점
            </li>
            <li>짝이 아닌 카드를 뒤집으면 점수는 깎이지 않지만, 다시 덮을 때까지 시간을 씁니다.</li>
            <li>시간이 다 돼서 끝나면 맞힌 쌍 점수만 들어갑니다. (한 쌍 {MATCH_POINTS}점)</li>
          </ul>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준 ({GAME_DURATION_SECONDS}초 안에 얻은 최종 점수)
          </Heading>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">점수</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300 font-bold">S</td>
                <td className="py-2 pr-3">4100점 이상</td>
                <td className="py-2">약 16초 안에 8쌍을 모두 맞히는 기억력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400 font-bold">A</td>
                <td className="py-2 pr-3">3400점 이상</td>
                <td className="py-2">23초 안팎에 다 맞히는 빠른 기억력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400 font-bold">B</td>
                <td className="py-2 pr-3">2400점 이상</td>
                <td className="py-2">33초 안에 8쌍을 다 맞히는 실력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400 font-bold">C</td>
                <td className="py-2 pr-3">1200점 이상</td>
                <td className="py-2">제한 시간 안에 8쌍을 모두 맞힘</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400 font-bold">D</td>
                <td className="py-2 pr-3">1199점 이하</td>
                <td className="py-2">시간 안에 다 못 맞힘 (한 쌍 150점)</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            고득점 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              짝이 아닌 카드 두 장은 위치를 외워 두세요. 다음에 같은 그림이 나오면 바로 짝을
              맞힐 수 있습니다.
            </li>
            <li>
              아직 본 적 없는 카드를 먼저 뒤집고, 그림이 나오면 아까 봤던 같은 그림이 어디
              있었는지 떠올려 보세요.
            </li>
            <li>
              카드 배열은 판마다 새로 섞입니다. 같은 판 안에서만 위치가 그대로 유지돼요.
            </li>
            <li>
              점수는 남은 시간이 많을수록 높아집니다. 망설이기보다 빨리 뒤집어 보는 편이
              시간을 벌고, 틀려도 위치를 기억하면 다음 짝을 바로 맞힐 수 있습니다.
            </li>
          </ul>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            조작 방법
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>모바일: 카드를 눌러 한 장씩 뒤집기</li>
            <li>PC: 방향키(또는 W·A·S·D)로 카드 사이를 옮기고, 엔터·스페이스로 뒤집기</li>
            <li>시작 화면에서 스페이스·엔터로 바로 시작할 수 있습니다.</li>
          </ul>
        </div>
      </section>

      <RelatedContent game="card-match" />
    </div>
  );
};

export default CardMatchContent;
