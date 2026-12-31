import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import MathRushGame from "@organisms/MathRushGame";
import { GAME_DURATION_SECONDS, WRONG_PENALTY_SECONDS } from "../../lib/mathRush";

const MathRushContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          암산 연산 러시
        </Heading>
        <Text className="text-2xl mb-6">Math Rush</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <MathRushGame />

        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            {GAME_DURATION_SECONDS}초 동안 화면에 뜨는 계산식의 정답을 보기 네 개 중에서 고르는
            게임입니다. 더하기·빼기로 시작해 곱셈과 나눗셈이 차례로 섞이고, 4문제를 맞힐 때마다
            난이도가 한 단계 올라갑니다. 정답을 맞히면 콤보가 쌓이고, 틀린 보기를 고르면 남은
            시간이 {WRONG_PENALTY_SECONDS}초 깎이면서 콤보가 끊깁니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            점수 계산
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>맞힌 문제 1개 = 기본 100점 + 푼 시간 보너스(최대 100점)</li>
            <li>빠를수록 보너스가 크고, 4초가 넘으면 보너스 없이 기본 점수만 들어갑니다.</li>
            <li>콤보 배율: 3콤보 1.1배 · 6콤보 1.2배 · 10콤보 1.3배</li>
            <li>틀린 보기를 고르면 남은 시간 -{WRONG_PENALTY_SECONDS}초, 콤보는 0으로</li>
          </ul>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            난이도 단계
          </Heading>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">단계</th>
                <th className="py-2 font-bold">나오는 계산</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-amber-300 font-bold">1단계</td>
                <td className="py-2">두 자리 더하기·빼기</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-amber-300 font-bold">2단계</td>
                <td className="py-2">한 자리 곱셈과 큰 덧셈·뺄셈</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-amber-300 font-bold">3단계</td>
                <td className="py-2">두 자리 × 한 자리, 나눗셈</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-amber-300 font-bold">4단계</td>
                <td className="py-2">나눗셈과 세 자리 계산</td>
              </tr>
            </tbody>
          </table>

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
                <td className="py-2 pr-3">2700점 이상</td>
                <td className="py-2">보기를 보자마자 답이 떠오르는 암산</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400 font-bold">A</td>
                <td className="py-2 pr-3">1900점 이상</td>
                <td className="py-2">콤보를 거의 끊지 않고 달리는 계산</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400 font-bold">B</td>
                <td className="py-2 pr-3">1300점 이상</td>
                <td className="py-2">평균보다 한 수 앞서는 암산 솜씨</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400 font-bold">C</td>
                <td className="py-2 pr-3">700점 이상</td>
                <td className="py-2">요령을 붙여 가는 단계</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400 font-bold">D</td>
                <td className="py-2 pr-3">699점 이하</td>
                <td className="py-2">보기에서 정답을 지우는 연습부터</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            고득점 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              정답을 계산하기 전에 보기를 먼저 훑어보세요. 마지막 자리 숫자만 비교해도 오답
              두세 개가 바로 지워집니다.
            </li>
            <li>
              끝자리 계산으로 후보를 줄이세요. 예를 들어 48 + 27은 끝자리가 5라서 &lsquo;…5&rsquo;인
              보기만 남습니다.
            </li>
            <li>
              곱셈은 &lsquo;20×7=140&rsquo;처럼 10의 자리를 먼저 계산한 뒤 나머지를 더하는 편이
              빠릅니다. 나눗셈은 &lsquo;몇 × 나누는 수&rsquo;인지 거꾸로 세어 보세요.
            </li>
            <li>
              콤보 3·6·10에서 배율이 오릅니다. 어려운 단계에서 1.5초를 아끼는 것보다 쉬운 단계에서
              콤보를 쌓아 두는 편이 점수에 유리합니다.
            </li>
          </ul>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            조작 방법
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>모바일: 보기 네 개 중 하나를 터치</li>
            <li>PC: 숫자키 1 · 2 · 3 · 4 (보기의 작은 번호와 같은 순서)</li>
            <li>시작 화면에서 스페이스·엔터로 바로 시작할 수 있습니다.</li>
          </ul>
        </div>
      </section>

      <RelatedContent game="math-rush" />
    </div>
  );
};

export default MathRushContent;
