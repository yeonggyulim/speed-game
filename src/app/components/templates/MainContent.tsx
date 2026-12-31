import Link from "next/link";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import GameList from "@organisms/GameList";
import { GUIDES } from "../../lib/site";

const MainContent: React.FC = () => {
  return (
    <div>
      <section className="bg-blue-900 text-center py-8">
        <Heading level={1} className="text-4xl font-bold mb-4">
          스피드 게임
        </Heading>
        <Text className="text-2xl mb-6">Speed Game</Text>
        {/* <Button className="py-2 px-6 rounded-full bg-green-500 text-black">
          ENJOY MORE
        </Button> */}
      </section>

      <section className="bg-black py-12 text-center">
        <Heading level={2} className="text-3xl font-bold mb-4">
          게임 리스트
        </Heading>
        <Text className="mb-10">핫한 스피드 게임을 만나보세요.</Text>
        <GameList />
      </section>

      <section className="bg-black pb-16 text-center">
        <div className="mx-auto max-w-2xl px-4 text-left">
          <Heading level={2} className="text-2xl font-bold mb-4 text-center">
            스피드 게임 소개
          </Heading>
          <Text className="text-sm leading-6 text-gray-300">
            스피드 게임은 회원가입이나 앱 설치 없이 브라우저에서 바로 즐기는 무료 미니게임
            모음입니다. 반응 속도, 순간 판단력, 시간 감각, 기억력, 손가락 속도를 각각 다른
            방식으로 측정하며, 모든
            게임은 한 판에 10~45초면 끝나 이동 중이나 잠깐 쉬는 시간에도 부담 없이 도전할 수
            있습니다. 점수는 서버가 아닌 내 브라우저에만 저장되므로 개인정보 걱정 없이
            즐길 수 있고, 결과 화면에서 카카오톡이나 링크로 친구에게 공유할 수 있습니다.
          </Text>

          <div className="mt-10 space-y-7">
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                반응 속도 테스트
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                화면이 초록색으로 바뀌는 순간 최대한 빠르게 클릭해 반응 시간을 재는
                게임입니다. 2~3초의 무작위 대기 뒤에 신호가 뜨기 때문에 미리 예측할 수
                없고, 성급하게 누르면 그 판은 무효가 됩니다. 3회의 기록을 평균 내어
                결과를 보여줍니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                1 to 25 스피드 터치
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                5×5로 흩어진 숫자를 1부터 25까지 순서대로 누르는 게임입니다. 순서를
                건너뛰거나 이미 누른 타일을 다시 누르면 0.5초 패널티가 붙습니다. 눈으로
                숫자를 찾고 손가락으로 누르는 과정이 모두 기록에 반영됩니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                10초 감각 테스트
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                타이머가 보이지 않는 상태에서 10초를 세어 딱 맞는 순간에 멈추는
                게임입니다. 3회 도전의 오차 절댓값을 모두 더한 총오차가 낮을수록
                정확하며, 손가락 감각과 속으로 세는 리듬이 결과를 가릅니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                색깔 스트룹 테스트
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                &ldquo;빨강&rdquo;이라는 글자가 파란색으로 칠해져 있을 때, 뜻은 무시하고
                칠해진 색을 고르는 게임입니다. 20문제를 푸는 데 걸린 총 시간에
                오답 패널티(1초)를 더해 기록을 만들기 때문에, 읽으려는 습관을 얼마나
                잘 참는지가 점수를 가릅니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                순간 숫자 암기
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                1.2~1.8초만 보이는 숫자를 외워 그대로 입력하는 게임입니다. 3자리에서
                시작해 한 번 맞힐 때마다 한 자리씩 늘어나고, 자릿수가 커질수록 보여 주는
                시간은 짧아집니다. 한 번이라도 틀리면 끝나며, 한 번에 성공한 최고 자릿수가
                기록이 됩니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                스피드 타겟 터치
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                20초 동안 필드에 하나씩 나타나는 빨간 타겟을 최대한 빠르게 누르는
                게임입니다. 명중할수록 타겟이 작아지고, 5콤보부터 1.25배·10콤보부터
                1.5배의 점수 배율이 붙습니다. 빈 곳을 누르면 미스로 콤보가 끊기며, 명중 수와
                평균 반응 속도가 결과에 함께 남습니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                10초 광클 챌린지
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                10초 동안 화면을 최대한 많이 두드려 총 터치 수를 재는 게임입니다.
                필드 어디든, 몇 개의 손가락이든 터치가 인정되며 PC에서는 스페이스바
                연타로도 칠 수 있습니다. 남은 시간과 실시간 초당 터치 수(CPS) 게이지가
                함께 표시되고, 1초 동안 가장 많이 친 최고 CPS도 결과에 남습니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                리듬 박자 챌린지
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                일정한 간격으로 흘러오는 24개의 박자를 오른쪽 판정선에 정확히 맞춰
                터치하는 게임입니다. 판정선과의 오차가 ±45ms면 PERFECT, ±100ms면
                GREAT, ±160ms면 GOOD으로 점수가 매겨지고, 박자를 놓치면 MISS가
                됩니다. 소리를 켜면 박자마다 클릭 소리가 나서 귀로 박자를 잡을 수
                있습니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                청개구리 가위바위보
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                상대의 손과 함께 뜨는 &lsquo;이겨라!&rsquo;와 &lsquo;져라!&rsquo; 지시어에 맞춰
                알맞은 손을 빠르게 내는 게임입니다. 총 20문제를 돌파하는 순수 시간에
                오답 패널티(개당 +1.0초)가 더해지며, 져야 하는 순간의 본능적 망설임을
                얼마나 빨리 극복하느냐가 기록을 결정합니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                절대 색감 테스트
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                20초 동안 같은 색 타일로 채워진 격자 속에서 혼자 색이 미세하게 다른
                타일 1개를 찾아내는 게임입니다. 단계가 올라갈수록 3×3에서 6×6까지
                격자가 넓어지고 색상 차이도 줄어들며, 틀린 타일을 누르면 남은 시간이
                1.5초 차감됩니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                두더지 스피드 잡기
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                20초 동안 3×3 구멍에서 불쑥 올라오는 두더지를 최대한 많이 잡는
                게임입니다. 두더지는 잠깐 머물다 스스로 내려가고, 잡은 수가 늘수록
                나오는 간격과 머무는 시간이 짧아집니다. 빈 구멍을 누르면 남은 시간이
                0.8초씩 깎입니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                화살표 러시
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                20초 동안 화면에 하나씩 뜨는 화살표를 보고 같은 방향을 빠르게 누르는
                게임입니다. 대부분은 화살표 방향 그대로지만, 빨간 화살표는 반대로 눌러야
                합니다. 방향을 틀리면 남은 시간이 1초 깎이고 콤보가 끊기며, 맞힌 화살표
                수가 늘수록 머무는 시간이 1.6초에서 0.85초까지 짧아집니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                암산 연산 러시
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                20초 동안 화면에 뜨는 계산식의 정답을 보기 네 개 중에서 고르는 게임입니다.
                두 자리 더하기·빼기로 시작해 곱셈과 나눗셈이 차례로 섞이고, 4문제를 맞힐
                때마다 난이도가 한 단계 올라갑니다. 틀린 보기를 고르면 남은 시간이
                1.5초 깎이고 콤보가 끊기며, 빠르게 풀수록 속도 보너스가 커집니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                기억의 카드 짝맞추기
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                45초 동안 4×4 카드 16장을 뒤집어 같은 그림 8쌍을 맞히는 기억력
                게임입니다. 짝이 아닌 카드는 0.7초 동안 보였다가 다시 덮이고, 짝을 맞힐
                때마다 150점을 받습니다. 제한 시간 안에 8쌍을 모두 맞히면 남은 시간
                1초당 100점이 보너스로 더해집니다.
              </Text>
            </div>
            <div>
              <Heading level={3} className="text-lg font-bold mb-2">
                사이먼 패턴 기억
              </Heading>
              <Text className="text-sm leading-6 text-gray-400">
                네 개의 패드(초록·빨강·노랑·파랑)가 차례로 켜지는 순서를 기억하고 그대로
                따라 누르는 게임입니다. 3개 순서로 시작해 한 라운드를 완성할 때마다
                하나씩 길어지고, 순서가 길어질수록 켜지는 시간과 입력 제한 시간이
                짧아집니다. 틀린 패드를 누르면 바로 끝나며, 15개까지 완성하면 완주입니다.
              </Text>
            </div>
          </div>

          <div className="mt-10">
            <Heading level={3} className="text-lg font-bold mb-3">
              등급 기준 한눈에 보기
            </Heading>
            <table className="w-full border-collapse text-left text-sm text-gray-300">
              <thead>
                <tr className="border-b border-gray-700 text-gray-200">
                  <th className="py-2 pr-3 font-bold">게임</th>
                  <th className="py-2 pr-3 font-bold">S</th>
                  <th className="py-2 pr-3 font-bold">A</th>
                  <th className="py-2 pr-3 font-bold">B</th>
                  <th className="py-2 font-bold">C</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-2 pr-3">1 to 25</td>
                  <td className="py-2 pr-3">14초 이하</td>
                  <td className="py-2 pr-3">18초 이하</td>
                  <td className="py-2 pr-3">24초 이하</td>
                  <td className="py-2">32초 이하</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-2 pr-3">10초 감각</td>
                  <td className="py-2 pr-3">평균오차 0.12초</td>
                  <td className="py-2 pr-3">0.35초</td>
                  <td className="py-2 pr-3">0.70초</td>
                  <td className="py-2">1.20초</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">스트룹</td>
                  <td className="py-2 pr-3">총 16초 이하</td>
                  <td className="py-2 pr-3">19초 이하</td>
                  <td className="py-2 pr-3">23초 이하</td>
                  <td className="py-2">28초 이하</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">숫자 암기</td>
                  <td className="py-2 pr-3">10자리 이상</td>
                  <td className="py-2 pr-3">8자리 이상</td>
                  <td className="py-2 pr-3">6자리 이상</td>
                  <td className="py-2">4자리 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">타겟 터치</td>
                  <td className="py-2 pr-3">34개 이상</td>
                  <td className="py-2 pr-3">27개 이상</td>
                  <td className="py-2 pr-3">20개 이상</td>
                  <td className="py-2">12개 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">10초 광클</td>
                  <td className="py-2 pr-3">80회 이상</td>
                  <td className="py-2 pr-3">65회 이상</td>
                  <td className="py-2 pr-3">50회 이상</td>
                  <td className="py-2">35회 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">리듬 박자</td>
                  <td className="py-2 pr-3">2200점 이상</td>
                  <td className="py-2 pr-3">1900점 이상</td>
                  <td className="py-2 pr-3">1550점 이상</td>
                  <td className="py-2">1150점 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">청개구리</td>
                  <td className="py-2 pr-3">12초 이하</td>
                  <td className="py-2 pr-3">16초 이하</td>
                  <td className="py-2 pr-3">21초 이하</td>
                  <td className="py-2">27초 이하</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">절대 색감</td>
                  <td className="py-2 pr-3">22단계 이상</td>
                  <td className="py-2 pr-3">17단계 이상</td>
                  <td className="py-2 pr-3">12단계 이상</td>
                  <td className="py-2">7단계 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">두더지</td>
                  <td className="py-2 pr-3">30마리 이상</td>
                  <td className="py-2 pr-3">24마리 이상</td>
                  <td className="py-2 pr-3">18마리 이상</td>
                  <td className="py-2">10마리 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">화살표 러시</td>
                  <td className="py-2 pr-3">8000점 이상</td>
                  <td className="py-2 pr-3">6200점 이상</td>
                  <td className="py-2 pr-3">4500점 이상</td>
                  <td className="py-2">2800점 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">암산 러시</td>
                  <td className="py-2 pr-3">2700점 이상</td>
                  <td className="py-2 pr-3">1900점 이상</td>
                  <td className="py-2 pr-3">1300점 이상</td>
                  <td className="py-2">700점 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">카드 짝맞추기</td>
                  <td className="py-2 pr-3">4100점 이상</td>
                  <td className="py-2 pr-3">3400점 이상</td>
                  <td className="py-2 pr-3">2400점 이상</td>
                  <td className="py-2">1200점 이상</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3">사이먼 패턴</td>
                  <td className="py-2 pr-3">12개 이상</td>
                  <td className="py-2 pr-3">10개 이상</td>
                  <td className="py-2 pr-3">8개 이상</td>
                  <td className="py-2">6개 이상</td>
                </tr>
              </tbody>
            </table>
            <Text className="mt-2 text-xs text-gray-500">
              기준을 넘으면 D등급입니다. 반응 속도 테스트는 등급 대신 3회 평균
              밀리초(ms)를 보여줍니다.
            </Text>
          </div>

          <div className="mt-10">
            <Heading level={3} className="text-lg font-bold mb-3">
              더 잘하기 위한 팁
            </Heading>
            <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
              <li>
                반응 속도는 신호가 뜨기 전에 미리 긴장하지 말고, 초록색이 된 뒤에
                움직여야 합니다. 예측해서 누르면 기록이 무효가 됩니다.
              </li>
              <li>
                1 to 25는 다음 숫자를 미리 눈으로 찾아두고 손가락은 화면 가까이에 두면
                빨라집니다. 양손을 번갈아 쓰면 이동 거리를 줄일 수 있습니다.
              </li>
              <li>
                10초 감각은 &ldquo;하나, 둘, 셋…&rdquo;처럼 일정한 속도로 세는 편이
                정확합니다. 첫 판에서 감을 잡고 2·3판에서 보정해 보세요.
              </li>
              <li>
                색깔 스트룹은 단어를 읽으려 하면 오히려 느려집니다. 글자를 흐릿하게 보듯
                두고 색만 판단하고, 네 색의 버튼 위치를 익혀 두면 손이 덜 망설입니다.
              </li>
              <li>
                순간 숫자 암기는 7자리가 넘어가면 두세 자리씩 끊어 덩어리로 외우세요.
                머릿속으로 소리 내어 읽으면 리듬이 남아 기억이 오래갑니다.
              </li>
              <li>
                스피드 타겟 터치는 손을 필드 가운데에 띄워 두고 타겟이 나타난 뒤에만
                움직이세요. 큰 타겟은 중심을 정확히 노리기보다 빠르게 스치는 편이 점수에
                유리합니다.
              </li>
              <li>
                10초 광클은 검지 두 개를 번갈아 쓰면 한 손가락보다 훨씬 빠릅니다. PC에서는
                스페이스바를 짧게 누르고 떼기를 반복하세요. 누르고 있을 때의 자동 반복은
                세지 않습니다.
              </li>
              <li>
                리듬 박자는 소리를 켜고 박자를 세며 치는 편이 정확합니다. 판정선을
                손가락으로 가리지 말고 화면 아래쪽을 가볍게 두드리세요.
              </li>
              <li>
                청개구리 가위바위보는 상대 손보다 지시어의 색상(초록: 이겨라, 빨강: 져라)을
                먼저 보세요. 색으로 행동 방침을 먼저 정하면 손가락이 덜 꼬입니다.
              </li>
              <li>
                절대 색감 테스트는 한 칸씩 뜯어보기보다 격자 가운데를 살짝 흐리게 바라보면
                다른 색이 먼저 눈에 띕니다. 화면 밝기를 높이면 구별이 쉬워집니다.
              </li>
              <li>
                두더지 스피드 잡기는 격자 전체를 흐릿하게 보면서 손가락을 화면 가까이
                띄워 두세요. 두더지가 내려간 구멍을 다시 누르면 시간만 깎입니다.
              </li>
              <li>
                화살표 러시는 화살표 모양보다 색을 먼저 보세요. 파란 화살표는 그대로, 빨간
                화살표는 반대로 — 규칙을 색으로 정해 두면 손이 덜 망설입니다. 틀리면 1초가
                깎이므로 애매할 때는 0.2초 더 보고 확실하게 누르는 편이 좋습니다.
              </li>
              <li>
                암산 러시는 계산을 끝내기 전에 보기부터 훑어보세요. 끝자리 숫자만 비교해도
                오답 두세 개가 지워지고, 곱셈은 10의 자리를 먼저 계산하면 빨라집니다.
              </li>
              <li>
                카드 짝맞추기는 짝이 아닌 두 장의 위치를 꼭 기억해 두세요. 모르는 카드를
                먼저 뒤집고, 아까 본 그림이 나오면 그 카드와 짝지어 바로 맞히면 시간을
                아낄 수 있습니다.
              </li>
              <li>
                사이먼 패턴 기억은 순서를 두세 개씩 묶어 덩어리로 외우고, 소리를 켜 패드마다
                다른 음높이로 순서를 함께 기억하세요. 순서를 다 본 뒤에는 망설이지 말고
                빠르게 눌러야 제한 시간 안에 여유가 생깁니다.
              </li>
              <li>같은 게임을 반복하면 기록이 쌓여 내 최고 기록과 바로 비교할 수 있습니다.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-gray-950 border-t border-gray-800 py-12 text-center">
        <div className="mx-auto max-w-2xl px-4">
          <Heading level={2} className="text-2xl font-bold mb-3 text-center">
            게임 가이드
          </Heading>
          <Text className="mb-8 text-sm leading-6 text-gray-400">
            각 게임이 무엇을 재는지, 기록은 어떻게 만들어지는지, 점수를 올리려면 무엇을 바꿔야
            하는지 정리한 글입니다.
          </Text>
          <ul className="space-y-3 text-left">
            {GUIDES.map((guide) => (
              <li key={guide.slug}>
                <Link
                  href={guide.path}
                  className="block rounded-xl border border-gray-800 bg-gray-900/60 px-4 py-3 hover:border-blue-500 transition-colors"
                >
                  <span className="block text-xs font-semibold text-blue-400">
                    {guide.category} · 읽는 시간 약 {guide.readingMinutes}분
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white">
                    {guide.title}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm">
            <Link
              href="/guides"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              가이드 전체 보기
            </Link>
            <Link
              href="/faq"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              자주 묻는 질문
            </Link>
            <Link
              href="/about"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              사이트 소개
            </Link>
            <Link
              href="/contact"
              className="text-blue-400 underline underline-offset-2 hover:text-blue-300"
            >
              문의하기
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MainContent;
