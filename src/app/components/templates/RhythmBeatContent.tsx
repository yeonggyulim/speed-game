import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import RhythmBeatGame from "@organisms/RhythmBeatGame";

const RhythmBeatContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          리듬 박자 챌린지
        </Heading>
        <Text className="text-2xl mb-6">Rhythm Beat Challenge</Text>
      </section>

      <section className="bg-black py-12 text-center">
        <RhythmBeatGame />
        <div className="mx-auto mt-10 max-w-md px-4 text-left">
          <Heading level={2} className="text-xl font-bold mb-3">
            이렇게 즐겨요
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            3·2·1 카운트다운 뒤 일정한 간격(약 0.55초)으로 박자가 시작됩니다. 왼쪽에서 오른쪽으로
            흘러오는 동그란 마커가 오른쪽 판정선에 닿는 순간 화면을 터치하세요. 마커는 한 번에
            두 개까지 보이고, 총 24개의 박자가 이어집니다. 한 판에 15초 남짓이면 끝나 손가락
            리듬을 깨우는 데 부담이 없습니다. PC에서는 스페이스바나 엔터로도 칠 수 있고, 화면
            오른쪽 위 스피커 버튼으로 박자 소리를 끄고 켤 수 있어요. 기록은 이 브라우저에
            저장되고, 결과 화면에서 카카오톡이나 링크로 친구에게 공유할 수 있습니다.
          </Text>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            점수 계산 방식
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            판정선에 닿은 시각과 터치한 시각의 차이(오차)로 판정이 갈립니다. 오차가 작을수록
            높은 점수를 받고, 박자를 아예 놓치면 MISS가 됩니다. 판정선과 너무 멀리 떨어진
            순간의 터치는 판정에 쓰이지 않으니 손이 미리 나가도 괜찮습니다.
          </Text>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">판정</th>
                <th className="py-2 pr-3 font-bold">오차</th>
                <th className="py-2 pr-3 font-bold">점수</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300">PERFECT</td>
                <td className="py-2 pr-3">±45ms</td>
                <td className="py-2 pr-3">100점</td>
                <td className="py-2">박자에 딱 붙음</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-sky-300">GREAT</td>
                <td className="py-2 pr-3">±100ms</td>
                <td className="py-2 pr-3">80점</td>
                <td className="py-2">아주 근접</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400">GOOD</td>
                <td className="py-2 pr-3">±160ms</td>
                <td className="py-2 pr-3">50점</td>
                <td className="py-2">살짝 빠르거나 느림</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-red-400">MISS</td>
                <td className="py-2 pr-3">±160ms 초과</td>
                <td className="py-2 pr-3">0점</td>
                <td className="py-2">놓친 박자</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            등급 기준
          </Heading>
          <Text className="text-sm leading-6 text-gray-400">
            24박자 × 100점, 만점은 2400점입니다. 총점으로 등급이 정해집니다.
          </Text>
          <table className="mt-3 w-full border-collapse text-left text-sm text-gray-300">
            <thead>
              <tr className="border-b border-gray-700 text-gray-200">
                <th className="py-2 pr-3 font-bold">등급</th>
                <th className="py-2 pr-3 font-bold">총점</th>
                <th className="py-2 font-bold">설명</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-yellow-300">S</td>
                <td className="py-2 pr-3">2200점 이상</td>
                <td className="py-2">박자가 몸에 새겨진 리듬 천재</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-blue-400">A</td>
                <td className="py-2 pr-3">1900점 이상</td>
                <td className="py-2">거의 모든 박자를 정확히</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-green-400">B</td>
                <td className="py-2 pr-3">1550점 이상</td>
                <td className="py-2">박자를 듣는 귀가 좋음</td>
              </tr>
              <tr className="border-b border-gray-800">
                <td className="py-2 pr-3 text-purple-400">C</td>
                <td className="py-2 pr-3">1150점 이상</td>
                <td className="py-2">조금만 더 붙이면 상승</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 text-gray-400">D</td>
                <td className="py-2 pr-3">1150점 미만</td>
                <td className="py-2">소리 켜고 천천히부터</td>
              </tr>
            </tbody>
          </table>

          <Heading level={2} className="text-xl font-bold mt-8 mb-3">
            기록을 늘리는 팁
          </Heading>
          <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
            <li>
              소리를 켜면 박자마다 클릭 소리가 나서 눈보다 귀로 박자를 잡기 쉬워집니다. 이어폰을
              쓰면 더 정확해요.
            </li>
            <li>
              마커를 쫓아가며 누르기보다, &ldquo;하나, 둘, 셋&rdquo; 하고 박자를 세면서 손끝에
              리듬을 미리 새겨 두면 판정이 안정됩니다.
            </li>
            <li>
              모바일에서는 엄지로 화면 아래쪽을 가볍게 두드리듯 치세요. 판정선을 손가락으로
              가리면 마커가 보이지 않습니다.
            </li>
            <li>
              초반 4~5박자에서 박자 간격에 몸을 맞추면 이후는 자동으로 따라옵니다. 첫 박자를
              놓쳤다면 간격을 세면서 다음 박자부터 다시 붙여 보세요.
            </li>
          </ul>
        </div>
      </section>

      <RelatedContent game="rhythm-beat" />
    </div>
  );
};

export default RhythmBeatContent;
