import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import NumberMemoryGame from "@organisms/NumberMemoryGame";

const NumberMemoryContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          순간 숫자 암기
        </Heading>
        <Text className="text-2xl mb-6">Number Memory Test</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <NumberMemoryGame />
        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            3자리 숫자가 화면에 1.8초 동안 나타났다가 사라집니다. 방금 본 숫자를 키패드로 그대로
            입력하면 성공이고, 한 자리 늘어난 숫자가 다시 나타나죠. 자릿수가 커질수록 보여 주는
            시간은 0.1초씩 짧아져 9자리부터는 1.2초만 보입니다. 한 번이라도 틀리면 그 자리에서
            끝나고, 한 번에 성공한 최고 자릿수로 등급이 정해집니다. 한 판에 보통 20~40초면
            끝나기 때문에 잠깐 쉬는 시간에 머리를 깨우기 좋아요. 기록은 이 브라우저에 저장되고,
            결과 화면에서 카카오톡이나 링크로 친구에게 공유할 수 있습니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            측정 방식과 등급 기준
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            등급은 한 번에 외워 맞힌 가장 긴 숫자의 자릿수로 정해집니다. 사람의 작업 기억은 보통
            7자리 안팎이라, 6~7자리는 평균, 8자리 이상이면 상위권입니다.
          </Text>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">성공 자릿수</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300">S</td>
                <td className="py-2 pr-3">10자리 이상</td>
                <td className="py-2">작업 기억력 괴물</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400">A</td>
                <td className="py-2 pr-3">8자리 이상</td>
                <td className="py-2">상위권 기억력</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400">B</td>
                <td className="py-2 pr-3">6자리 이상</td>
                <td className="py-2">평균(7자리) 근처</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400">C</td>
                <td className="py-2 pr-3">4자리 이상</td>
                <td className="py-2">조금 더 집중하면 늘어남</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400">D</td>
                <td className="py-2 pr-3">3자리 실패</td>
                <td className="py-2">3자리부터 다시</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            기록을 늘리는 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              7자리 넘어가면 한 자리씩 외우기 어려워집니다. &ldquo;742&rdquo; &ldquo;9051&rdquo;처럼
              두세 자리씩 끊어 덩어리로 외우면 훨씬 오래 남습니다.
            </li>
            <li>
              숫자를 눈으로만 보지 말고 머릿속으로 소리 내어 읽으세요. 리듬이 붙으면 앞 숫자가
              자연스럽게 다음 숫자를 불러옵니다.
            </li>
            <li>
              시간이 짧아지므로 마지막 한두 자리에 정신이 팔리지 않게, 처음부터 끝까지 한 번에
              훑는 습관을 들이세요.
            </li>
            <li>키패드 위치는 눈으로 찾지 말고 손가락으로 익혀 두면 입력 시간이 줄어듭니다.</li>
          </ul>
        </div>
      </section>

      <RelatedContent game="number-memory" />
    </div>
  );
};

export default NumberMemoryContent;
