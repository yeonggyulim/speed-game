import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import StroopGame from "@organisms/StroopGame";

const StroopContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          색깔 스트룹 테스트
        </Heading>
        <Text className="text-2xl mb-6">Color Stroop Test</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <StroopGame />
        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            화면에 &ldquo;빨강&rdquo;, &ldquo;파랑&rdquo; 같은 색 이름이 나옵니다. 하지만 그 단어는
            엉뚱한 색으로 칠해져 있죠. 글자의 뜻에 속지 말고, 글자가 실제로 칠해진 색을 골라야
            합니다. 20문제를 푸는 데 걸린 총 시간에 오답 패널티(문제당 1초)를 더해 등급이 정해지고,
            기록은 이 브라우저에 저장됩니다. 문제당 1초 남짓이면 20문제를 30초 안에 끝낼 수 있어,
            이동 중이나 잠깐 쉬는 시간에 가볍게 도전하기 좋아요. 결과 화면에서 카카오톡이나 링크로
            친구에게 공유할 수 있습니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            측정 방식과 등급 기준
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            정답을 고른 순간까지의 반응 시간을 20문제 모두 더하고, 오답마다 1.00초를 더한 값이
            총 기록입니다. 총 기록이 짧을수록 등급이 높습니다.
          </Text>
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
                <td className="py-2 pr-3 text-yellow-300">S</td>
                <td className="py-2 pr-3">16.00초 이하</td>
                <td className="py-2">글자를 읽지 않고 색을 봄</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400">A</td>
                <td className="py-2 pr-3">19.00초 이하</td>
                <td className="py-2">색과 글자를 자유자재로 분리</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400">B</td>
                <td className="py-2 pr-3">23.00초 이하</td>
                <td className="py-2">평균 이상</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400">C</td>
                <td className="py-2 pr-3">28.00초 이하</td>
                <td className="py-2">조금만 더 집중하면 정확해짐</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400">D</td>
                <td className="py-2 pr-3">28.00초 초과</td>
                <td className="py-2">색만 보는 연습부터</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            기록을 줄이는 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              단어를 읽으려 하면 오히려 느려집니다. 글자를 흐릿하게 보듯 보고 색만 판단하세요.
            </li>
            <li>
              같은 색이 연달아 나와도 손가락을 미리 올려두지 말고, 문제가 바뀐 뒤에 움직이세요.
              성급하게 누르면 오답 패널티가 큽니다.
            </li>
            <li>네 색의 위치를 익혀 두면 눈을 내리지 않고도 빠르게 고를 수 있습니다.</li>
            <li>PC에서는 숫자 키 1~4를 쓰면 손이 덜 움직여 기록이 단축됩니다.</li>
          </ul>
        </div>
      </section>

      <RelatedContent game="stroop" />
    </div>
  );
};

export default StroopContent;
