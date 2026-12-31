import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import ColorSpotGame from "@organisms/ColorSpotGame";

const ColorSpotContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          절대 색감 테스트
        </Heading>
        <Text className="text-2xl mb-6">Color Spot Speed Test</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <ColorSpotGame />

        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            20초 동안 같은 색으로 채워진 격자 속에서 혼자 색이 다른 타일 1개를 빠르게
            찾아 누르는 게임입니다. 초반에는 3×3 격자에서 뚜렷한 차이로 시작하지만,
            단계가 올라갈수록 4×4, 5×5, 6×6으로 칸이 많아지고 색상 차이도 점점
            미세해집니다. 틀린 타일을 누르면 남은 시간이 1.5초씩 깎이므로 정확도와
            속도의 균형을 맞추는 것이 핵심입니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준 (20초 클리어 단계)
          </Heading>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">클리어 단계</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300 font-bold">S</td>
                <td className="py-2 pr-3">22단계 이상</td>
                <td className="py-2">미세한 차이도 바로 찾아내는 절대 색감</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400 font-bold">A</td>
                <td className="py-2 pr-3">17단계 이상</td>
                <td className="py-2">빠른 시선 스캔과 정확한 색 구별</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400 font-bold">B</td>
                <td className="py-2 pr-3">12단계 이상</td>
                <td className="py-2">평균보다 뛰어난 안정적 색감</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400 font-bold">C</td>
                <td className="py-2 pr-3">7단계 이상</td>
                <td className="py-2">고단계 진입을 연습하는 단계</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400 font-bold">D</td>
                <td className="py-2 pr-3">6단계 이하</td>
                <td className="py-2">화면 밝기를 높이면 훨씬 잘 보입니다</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            고득점 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              타일을 하나씩 뜯어보기보다 격자 전체의 가운데를 살짝 흐리게 바라보면
              튀는 색이 한눈에 먼저 들어옵니다.
            </li>
            <li>
              오답 1회마다 1.5초가 깎여 1~2단계를 날리게 되므로, 확실할 때만 누르는 편이
              유리합니다.
            </li>
            <li>
              스마트폰의 트루톤·야간 모드(블루라이트 차단)를 끄고 밝기를 높이면 미세한
              명도 차이가 더 또렷해집니다.
            </li>
          </ul>
        </div>
      </section>

      <RelatedContent game="color-spot" />
    </div>
  );
};

export default ColorSpotContent;
