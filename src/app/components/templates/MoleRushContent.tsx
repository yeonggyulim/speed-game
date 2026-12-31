import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import MoleRushGame from "@organisms/MoleRushGame";
import { EMPTY_TAP_PENALTY_SECONDS } from "../../lib/moleRush";

const MoleRushContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          두더지 스피드 잡기
        </Heading>
        <Text className="text-2xl mb-6">Mole Rush</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <MoleRushGame />

        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            20초 동안 3×3 구멍에서 불쑥 올라오는 두더지를 최대한 많이 잡는 게임입니다.
            두더지는 잠깐 머물다가 스스로 내려가므로, 올라온 순간을 놓치면 그대로
            &lsquo;놓침&rsquo;이 됩니다. 잡은 마리 수가 늘어날수록 두더지가 나오는 간격과
            머무는 시간이 함께 빨라지고, 빈 구멍을 누르면 남은 시간이{" "}
            {EMPTY_TAP_PENALTY_SECONDS}초씩 깎이므로 손이 앞서는 순간 손해를 봅니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준 (20초 동안 잡은 마리)
          </Heading>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">잡은 마리</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300 font-bold">S</td>
                <td className="py-2 pr-3">30마리 이상</td>
                <td className="py-2">눈으로 보고 손이 따라가는 최상위 반사신경</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400 font-bold">A</td>
                <td className="py-2 pr-3">24마리 이상</td>
                <td className="py-2">두 구멍을 동시에 살피는 시야</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400 font-bold">B</td>
                <td className="py-2 pr-3">18마리 이상</td>
                <td className="py-2">평균보다 빠른 손놀림</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400 font-bold">C</td>
                <td className="py-2 pr-3">10마리 이상</td>
                <td className="py-2">요령을 잡아 가는 단계</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400 font-bold">D</td>
                <td className="py-2 pr-3">9마리 이하</td>
                <td className="py-2">두더지가 올라온 구멍만 노려 보세요</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            고득점 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              손가락을 구멍 하나에 붙여 두지 말고 화면 가운데 위에 살짝 띄워 두면 두
              구멍에 동시에 대응하기 쉽습니다.
            </li>
            <li>
              두더지가 내려간 뒤 같은 구멍을 다시 누르면 빈 구멍으로 처리되어 시간이
              깎입니다. 확실히 올라온 구멍만 누르세요.
            </li>
            <li>
              후반에는 두더지가 머무는 시간이 0.6초 아래로 짧아집니다. 잡은 수가 늘수록
              시선을 격자 전체로 넓혀 두는 편이 유리합니다.
            </li>
          </ul>
        </div>
      </section>

      <RelatedContent game="mole-rush" />
    </div>
  );
};

export default MoleRushContent;
