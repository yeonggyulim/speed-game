import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import NumberTouchGame from "@organisms/NumberTouchGame";

const NumberTouchContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          1 to 25 스피드 터치
        </Heading>
        <Text className="text-2xl mb-6">1 to 25 Speed Touch</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <NumberTouchGame />
        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            5×5 타일의 숫자를 1부터 25까지 순서대로 누르면 끝. 순서를 건너뛰거나 이미 누른 타일을
            다시 누르면 0.5초 패널티가 붙습니다. 10~30초면 한 판이 끝나니 이동 중이나 잠깐 쉬는
            시간에 가볍게 도전해 보세요. 기록은 이 브라우저에 저장되어 내 최고 기록과 비교할 수 있고,
            결과 화면에서 카카오톡이나 링크로 친구에게 공유할 수 있습니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            패널티를 포함한 최종 기록(터치 시간 + 실수 횟수 × 0.5초)으로 등급이 정해집니다.
          </Text>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">기록</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300">S</td>
                <td className="py-2 pr-3">14초 이하</td>
                <td className="py-2">인간 스캐너 수준</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400">A</td>
                <td className="py-2 pr-3">18초 이하</td>
                <td className="py-2">손가락이 먼저 움직이는 속도</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400">B</td>
                <td className="py-2 pr-3">24초 이하</td>
                <td className="py-2">평균 이상</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400">C</td>
                <td className="py-2 pr-3">32초 이하</td>
                <td className="py-2">연습하면 금방 빨라지는 단계</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400">D</td>
                <td className="py-2 pr-3">32초 초과</td>
                <td className="py-2">우선 순서 익히기</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            기록을 줄이는 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>숫자를 누른 직후 다음 숫자를 미리 눈으로 찾아두면 시선 이동 시간이 줄어듭니다.</li>
            <li>한 손보다 양손을 번갈아 쓰면 화면을 가로지르는 거리가 짧아집니다.</li>
            <li>서두르다 순서를 건너뛰면 0.5초가 붙으니, 정확하게 누르는 것이 먼저입니다.</li>
            <li>결과 화면의 터치 시간과 패널티 횟수를 보면 무엇을 고쳐야 하는지 알 수 있습니다.</li>
          </ul>
        </div>
      </section>

      <RelatedContent game="number-touch" />
    </div>
  );
};

export default NumberTouchContent;
