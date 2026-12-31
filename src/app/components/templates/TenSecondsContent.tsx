import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import TenSecondsGame from "@organisms/TenSecondsGame";

const TenSecondsContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          10초 감각 테스트
        </Heading>
        <Text className="text-2xl mb-6">10 Second Sense</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <TenSecondsGame />
        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            타이머를 보지 말고 10.00초를 세어, 딱 맞는 순간에 STOP을 누르세요. 세 번의 도전에서
            목표와 얼마나 차이 났는지(오차)를 모두 더한 값으로 등급이 정해집니다. 시간은 화면에
            보이지 않으니 손가락 감각과 속으로 세는 리듬이 전부예요. 세 판이면 약 30초, 이동 중이나
            잠깐 쉬는 시간에 가볍게 도전해 보세요. 기록은 이 브라우저에 저장되어 최고 기록과 비교할
            수 있고, 결과 화면에서 카카오톡이나 링크로 친구에게 공유할 수 있습니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            측정 방식과 등급 기준
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            3회 도전의 오차 절댓값을 모두 더한 총오차를 3으로 나눈 평균 오차로 등급이 정해집니다.
            일찍 멈추면 음수, 늦게 멈추면 양수로 기록되며, 방향과 관계없이 목표에서 벗어난
            크기만 반영됩니다.
          </Text>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">평균 오차</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300">S</td>
                <td className="py-2 pr-3">0.12초 이하</td>
                <td className="py-2">원시인의 시간 감각</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400">A</td>
                <td className="py-2 pr-3">0.35초 이하</td>
                <td className="py-2">거의 시계 수준</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400">B</td>
                <td className="py-2 pr-3">0.70초 이하</td>
                <td className="py-2">평균 이상</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400">C</td>
                <td className="py-2 pr-3">1.20초 이하</td>
                <td className="py-2">조금만 더 집중하면 정확해짐</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400">D</td>
                <td className="py-2 pr-3">1.20초 초과</td>
                <td className="py-2">속으로 세는 연습부터</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            오차를 줄이는 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>&ldquo;하나, 둘, 셋…&rdquo;처럼 일정한 속도로 세면 판마다 편차가 줄어듭니다.</li>
            <li>첫 판에서 내 리듬이 얼마나 빠른지 확인하고, 2·3판에서 보정해 보세요.</li>
            <li>호흡을 길게 내쉬며 세면 긴장으로 빨라지는 오차를 줄일 수 있습니다.</li>
            <li>결과 화면의 &ldquo;늦게 / 빠르게&rdquo; 표시를 보면 내가 어느 쪽으로 치우치는지 알 수 있습니다.</li>
          </ul>
        </div>
      </section>

      <RelatedContent game="ten-seconds" />
    </div>
  );
};

export default TenSecondsContent;
