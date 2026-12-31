import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import ArrowRushGame from "@organisms/ArrowRushGame";
import { GAME_DURATION_SECONDS, WRONG_PENALTY_SECONDS } from "../../lib/arrowRush";

const ArrowRushContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          화살표 러시
        </Heading>
        <Text className="text-2xl mb-6">Arrow Rush</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <ArrowRushGame />

        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            {GAME_DURATION_SECONDS}초 동안 화면에 하나씩 뜨는 화살표(↑ ↓ ← →)를 보고 같은
            방향을 누르는 게임입니다. 대부분은 &lsquo;그대로!&rsquo;라서 화살표 방향을 그대로
            누르면 되지만, 간헐적으로 나타나는 빨간 화살표는 &lsquo;반대로!&rsquo;입니다.
            빨간 화살표에는 표시된 방향의 반대를 눌러야 합니다. 방향을 틀리게 누르면 남은
            시간이 {WRONG_PENALTY_SECONDS}초 깎이고 콤보가 끊기며, 화살표가 사라질 때까지
            누르지 못해도 놓친 것으로 처리되어 콤보가 끊깁니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            점수 계산
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>맞힌 화살표 1개 = 기본 100점 + 반응 속도 보너스(최대 100점)</li>
            <li>콤보 배율: 5콤보 1.15배 · 10콤보 1.25배 · 20콤보 1.4배</li>
            <li>
              처리한 화살표가 늘수록 화살표가 머무는 시간이 1.6초에서 0.85초까지 짧아지고,
              5개를 넘기면 빨간 화살표 비율이 점점 높아집니다.
            </li>
          </ul>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준 ({GAME_DURATION_SECONDS}초 동안 얻은 점수)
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
                <td className="py-2 pr-3">8000점 이상</td>
                <td className="py-2">화살표와 함정을 알아보는 속도가 최상위</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400 font-bold">A</td>
                <td className="py-2 pr-3">6200점 이상</td>
                <td className="py-2">콤보를 거의 끊지 않고 달리는 손</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400 font-bold">B</td>
                <td className="py-2 pr-3">4500점 이상</td>
                <td className="py-2">평균보다 빠른 판단과 입력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400 font-bold">C</td>
                <td className="py-2 pr-3">2800점 이상</td>
                <td className="py-2">요령을 잡아 가는 단계</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400 font-bold">D</td>
                <td className="py-2 pr-3">2799점 이하</td>
                <td className="py-2">빨간 화살표만 반대로 누르면 됩니다</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            고득점 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              화살표 전체를 보지 말고 <strong>색</strong>을 먼저 확인하세요. 파란 화살표는
              방향 그대로, 빨간 화살표는 반대로 — 색으로 규칙을 먼저 정하면 손이 덜 망설입니다.
            </li>
            <li>
              손가락을 방향 버튼 가운데(엄지가 닿는 자리)에 살짝 띄워 두면 네 방향을 모두
              짧은 거리로 누를 수 있습니다. 스와이프가 편하면 화살표 카드에서 바로 밀어도
              됩니다.
            </li>
            <li>
              한 번 틀리면 {WRONG_PENALTY_SECONDS}초가 깎이므로, 애매할 때는 빠르게 누르기보다
              0.2초 더 보고 확실하게 누르는 편이 점수에 유리합니다.
            </li>
            <li>
              콤보 5·10·20에서 배율이 오릅니다. 초반에 콤보를 쌓아 두면 같은 속도로도 점수가
              훨씬 커집니다.
            </li>
          </ul>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            조작 방법
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>모바일: 화면 아래 방향 버튼 4개 또는 화살표 카드에서 스와이프</li>
            <li>PC: 방향키(↑ ↓ ← →) 또는 W · A · S · D</li>
            <li>시작 화면에서 스페이스·엔터로 바로 시작할 수 있습니다.</li>
          </ul>
        </div>
      </section>

      <RelatedContent game="arrow-rush" />
    </div>
  );
};

export default ArrowRushContent;
