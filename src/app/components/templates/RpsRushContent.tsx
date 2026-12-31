import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import RpsRushGame from "@organisms/RpsRushGame";

const RpsRushContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          청개구리 가위바위보
        </Heading>
        <Text className="text-2xl mb-6">Reverse Rock-Paper-Scissors</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <RpsRushGame />

        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            화면에 상대의 손(바위, 가위, 보)과 함께 ‘이겨라!’ 또는 ‘져라!’ 지시어가
            동시에 나타납니다. 지시어가 ‘이겨라!’면 상대를 이기는 손을 내고,
            ‘져라!’면 반대로 상대에게 지는 손을 내야 합니다. 총 20문제를 풀 때까지
            걸린 순수 시간에 오답당 +1.0초 패널티를 더해 최종 기록과 등급이 매겨집니다.
            우리는 평소 무의식중에 상대를 이기려고 하기 때문에, ‘져라!’라는 지시어를
            보는 순간 뇌에서 한 번 더 멈칫하게 됩니다. 이 인지 갈등을 얼마나 빠르게
            극복하느냐가 승부의 열쇠입니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            게임 규칙 한눈에 보기
          </Heading>
          <div className="mt-3 space-y-2 text-sm text-gray-300">
            <div className="rounded-xl border border-emerald-800 bg-emerald-950/40 p-3">
              <span className="font-bold text-emerald-400">🟢 이겨라!</span>
              <p className="mt-1 text-xs text-gray-400">
                상대가 바위면 <span className="text-white font-bold">보</span> / 상대가
                가위면 <span className="text-white font-bold">바위</span> / 상대가 보면{" "}
                <span className="text-white font-bold">가위</span>
              </p>
            </div>
            <div className="rounded-xl border border-rose-800 bg-rose-950/40 p-3">
              <span className="font-bold text-rose-400">🔴 져라!</span>
              <p className="mt-1 text-xs text-gray-400">
                상대가 바위면 <span className="text-white font-bold">가위</span> / 상대가
                가위면 <span className="text-white font-bold">보</span> / 상대가 보면{" "}
                <span className="text-white font-bold">바위</span>
              </p>
            </div>
          </div>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준 (20문제 총 시간)
          </Heading>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">총 기록</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300 font-bold">S</td>
                <td className="py-2 pr-3">12초 이하</td>
                <td className="py-2">뇌 정지 없이 반사적으로 손이 나감</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400 font-bold">A</td>
                <td className="py-2 pr-3">16초 이하</td>
                <td className="py-2">빠른 인지 전환 능력 보유</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400 font-bold">B</td>
                <td className="py-2 pr-3">21초 이하</td>
                <td className="py-2">평균보다 빠른 판단력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400 font-bold">C</td>
                <td className="py-2 pr-3">27초 이하</td>
                <td className="py-2">‘져라’에서 멈칫하는 단계</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400 font-bold">D</td>
                <td className="py-2 pr-3">27초 초과</td>
                <td className="py-2">연습하면 금방 줄어듭니다</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            기록 단축 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              상대 손보다 <span className="text-white font-bold">지시어의 색상</span>
              (초록 = 이겨라, 빨강 = 져라)을 먼저 눈에 담으세요. 색으로 먼저 행동 모드를
              결정하면 손이 덜 망설입니다.
            </li>
            <li>
              오답은 +1초가 더해지므로 무턱대고 연타하기보다는 0.1~0.2초 정도 침착하게
              보고 누르는 편이 총 기록에 유리합니다.
            </li>
            <li>
              PC에서는 세 손가락을 1(가위), 2(바위), 3(보) 키에 올려두고 플레이하면 모바일보다
              훨씬 빠르게 누를 수 있습니다.
            </li>
          </ul>
        </div>
      </section>

      <RelatedContent game="rps-rush" />
    </div>
  );
};

export default RpsRushContent;
