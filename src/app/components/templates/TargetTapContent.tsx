import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import TargetTapGame from "@organisms/TargetTapGame";

const TargetTapContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          스피드 타겟 터치
        </Heading>
        <Text className="text-2xl mb-6">Target Tap Test</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <TargetTapGame />
        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            3·2·1 카운트다운 뒤 20초 동안 필드에 하나씩 나타나는 빨간 타겟을 최대한 빠르게
            터치합니다. 타겟을 맞히면 바로 다음 타겟이 다른 자리에 나타나고, 명중할수록 타겟이
            조금씩 작아져 후반으로 갈수록 손이 바빠집니다. 빈 곳을 누르면 미스로 콤보가
            끊기고, 5콤보부터 1.25배, 10콤보부터 1.5배 점수 배율이 붙습니다. 20초가 끝나면
            점수와 명중 수, 최대 콤보, 평균 반응 속도로 결과를 보여 주고 등급이 정해집니다.
            한 판에 25초 남짓이면 끝나기 때문에 잠깐 쉬는 시간에 손가락을 깨우기 좋아요.
            기록은 이 브라우저에 저장되고, 결과 화면에서 카카오톡이나 링크로 친구에게 공유할
            수 있습니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            점수 계산 방식
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            타겟 1개를 맞히면 기본 100점에 속도 보너스(최대 100점)가 더해집니다. 타겟이 나타난
            뒤 120ms 안에 누르면 보너스 만점, 700ms가 넘으면 보너스가 없습니다. 여기에 콤보
            배율(5콤보 이상 ×1.25, 10콤보 이상 ×1.5)을 곱해 점수를 쌓습니다. 미스는 콤보만
            끊고 점수를 깎지는 않습니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            등급은 20초 동안 명중한 타겟 수로 정해집니다.
          </Text>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">명중 수</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300">S</td>
                <td className="py-2 pr-3">34개 이상</td>
                <td className="py-2">눈과 손이 한 몸</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400">A</td>
                <td className="py-2 pr-3">27개 이상</td>
                <td className="py-2">상위권 반응 속도</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400">B</td>
                <td className="py-2 pr-3">20개 이상</td>
                <td className="py-2">평균보다 빠름</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400">C</td>
                <td className="py-2 pr-3">12개 이상</td>
                <td className="py-2">조금 더 연습하면 상승</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400">D</td>
                <td className="py-2 pr-3">12개 미만</td>
                <td className="py-2">타겟이 나타나는 순간을 노리기</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            기록을 늘리는 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              손가락을 화면 가까이에 띄워 두고, 타겟이 나타나면 이동 거리를 줄이는 방향으로
              누르세요. 필드 가장자리보다 가운데에 손을 두면 어느 쪽으로든 빠르게 갈 수
              있습니다.
            </li>
            <li>
              큰 타겟은 중심을 정확히 노리기보다 빠르게 스치는 편이 낫습니다. 명중 판정은
              타겟 원 안이면 충분해요.
            </li>
            <li>
              빈 곳을 눌러 콤보가 끊기면 배율이 사라집니다. 확신이 없으면 필드를 크게 훑지 말고
              타겟이 보인 뒤에만 움직이세요.
            </li>
            <li>
              후반에는 타겟이 작아지므로, 앞쪽에서 콤보를 최대한 쌓아 두고 마지막 5초는
              정확도에 집중하는 편이 점수가 높습니다.
            </li>
          </ul>
        </div>
      </section>

      <RelatedContent game="target-tap" />
    </div>
  );
};

export default TargetTapContent;
