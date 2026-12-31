import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import TapSpeedGame from "@organisms/TapSpeedGame";

const TapSpeedContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          10초 광클 챌린지
        </Heading>
        <Text className="text-2xl mb-6">10 Second Tap Speed</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <TapSpeedGame />
        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            3·2·1 카운트다운 뒤 10초 동안 화면을 최대한 많이 두드리는 게임입니다. 손가락이든
            마우스든 상관없이 필드 안이면 어디든 터치가 인정되고, 두 손가락을 동시에 써도 각각
            따로 세어 줍니다. PC에서는 스페이스바 연타로도 칠 수 있어요. 화면에는 남은 시간과
            실시간 초당 터치 수(CPS) 게이지가 함께 표시되어 지금 얼마나 빠르게 치고 있는지
            바로 보입니다. 10초가 끝나면 총 터치 수와 평균 CPS, 1초 동안 가장 많이 친 최고
            CPS가 결과로 남고 등급이 정해집니다. 한 판에 15초 남짓이면 끝나서 손가락을 깨우는
            용도로 부담 없이 즐길 수 있습니다. 기록은 이 브라우저에 저장되고, 결과 화면에서
            카카오톡이나 링크로 친구에게 공유할 수 있어요.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            점수 계산 방식
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            등급은 10초 동안 누른 총 터치 수로 정해집니다. 평균 CPS는 총 터치 수를 10으로 나눈
            값(초당 터치 수)이고, 최고 CPS는 1초 창 안에서 가장 많이 누른 횟수입니다. 그래서
            중간에 손이 느려져도 초반 스퍼트가 빠르면 최고 CPS가 높게 나옵니다. 누르고 있어서
            자동으로 반복되는 키보드 입력은 세지 않으므로, 스페이스바는 한 번 누르고 떼기를
            반복해야 합니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            등급은 10초 동안 누른 총 터치 수로 정해집니다.
          </Text>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">총 터치</th>
                <th className="py-2 pr-3 font-bold">평균 CPS</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300">S</td>
                <td className="py-2 pr-3">80회 이상</td>
                <td className="py-2 pr-3">8.0 이상</td>
                <td className="py-2">손가락에 모터 장착</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400">A</td>
                <td className="py-2 pr-3">65회 이상</td>
                <td className="py-2 pr-3">6.5 이상</td>
                <td className="py-2">광클 상위권</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400">B</td>
                <td className="py-2 pr-3">50회 이상</td>
                <td className="py-2 pr-3">5.0 이상</td>
                <td className="py-2">평균보다 빠름</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400">C</td>
                <td className="py-2 pr-3">35회 이상</td>
                <td className="py-2 pr-3">3.5 이상</td>
                <td className="py-2">손목을 풀면 상승</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400">D</td>
                <td className="py-2 pr-3">35회 미만</td>
                <td className="py-2 pr-3">3.5 미만</td>
                <td className="py-2">가볍게 두드리기부터</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            기록을 늘리는 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              손가락을 필드에 붙여 두고 손목을 살짝 튕기듯 두드리세요. 팔 전체를 움직이면
              금방 지치고 속도도 떨어집니다.
            </li>
            <li>
              모바일에서는 검지 두 개를 번갈아 쓰면 한 손가락보다 훨씬 빨리 칠 수 있습니다.
              두 손가락을 동시에 눌러도 각각 카운트돼요.
            </li>
            <li>
              PC에서는 스페이스바를 짧게 누르고 떼기를 반복하는 편이 마우스 연타보다 빠릅니다.
              누르고 있는 동안의 자동 반복은 세지 않으니 주의하세요.
            </li>
            <li>
              초반 3초에 최대 속도로 몰아치고, 후반에는 손가락 모양을 유지하는 데 집중하면
              최고 CPS와 총 터치를 함께 챙길 수 있습니다.
            </li>
          </ul>
        </div>
      </section>

      <RelatedContent game="tap-speed" />
    </div>
  );
};

export default TapSpeedContent;
