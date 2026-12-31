import RelatedContent from "./RelatedContent";
import Heading from "@atoms/Heading";
import Text from "@atoms/Text";
import ReactionTest from "@organisms/ReactionTest";

const ReactionContent: React.FC = () => {
    return (
        <div>
            <section className="bg-blue-900 text-center py-8">
                <Heading level={1} className="text-4xl font-bold mb-4">
                    반응 속도 테스트
                </Heading>
                <Text className="text-2xl mb-6">Reaction Speed Test</Text>
            </section>

            <section className="bg-black py-12 text-center">
                <ReactionTest />
                <div className="mx-auto mt-10 max-w-md px-4 text-left">
                    <Heading level={2} className="text-xl font-bold mb-3">
                        이렇게 즐겨요
                    </Heading>
                    <Text className="text-sm leading-6 text-gray-400">
                        큰 원을 한 번 누르면 테스트가 시작됩니다. 2~3초 사이의 무작위 대기
                        뒤에 원이 초록색으로 바뀌는데, 그 순간 최대한 빠르게 다시 누르면
                        신호에서 클릭까지 걸린 시간이 밀리초(ms)로 기록됩니다. 빨간색일 때
                        미리 누르면 &ldquo;너무 성급하시네요&rdquo;와 함께 그 판이 무효가 되고
                        처음부터 다시 시작합니다. 3회의 기록을 평균 내어 결과 화면에
                        보여주며, 이 브라우저에 저장된 기록과 비교할 수 있습니다.
                    </Text>

                    <Heading level={2} className="text-xl font-bold mt-8 mb-3">
                        내 반응 속도는 어느 정도일까요?
                    </Heading>
                    <table className="w-full border-collapse text-left text-sm text-gray-300">
                        <thead>
                            <tr className="border-b border-gray-700 text-gray-200">
                                <th className="py-2 pr-3 font-bold">평균 반응 속도</th>
                                <th className="py-2 font-bold">참고 기준</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-800">
                                <td className="py-2 pr-3">150ms 이하</td>
                                <td className="py-2">매우 빠름 (엘리트 운동선수 수준)</td>
                            </tr>
                            <tr className="border-b border-gray-800">
                                <td className="py-2 pr-3">150~200ms</td>
                                <td className="py-2">빠른 편 (게임·스포츠 숙련자 수준)</td>
                            </tr>
                            <tr className="border-b border-gray-800">
                                <td className="py-2 pr-3">200~250ms</td>
                                <td className="py-2">성인 평균</td>
                            </tr>
                            <tr>
                                <td className="py-2 pr-3">300ms 이상</td>
                                <td className="py-2">느린 편 (컨디션·집중도 영향)</td>
                            </tr>
                        </tbody>
                    </table>
                    <Text className="mt-2 text-xs text-gray-500">
                        일반적인 시각 반응 속도 참고치이며, 기기·네트워크·컨디션에 따라 달라질 수
                        있습니다.
                    </Text>

                    <Heading level={2} className="text-xl font-bold mt-8 mb-3">
                        기록을 줄이는 팁
                    </Heading>
                    <ul className="space-y-2 pl-5 list-disc text-sm leading-6 text-gray-400">
                        <li>신호를 예측해 미리 누르면 무효가 되니, 색이 바뀐 뒤에 움직이세요.</li>
                        <li>마우스보다는 터치스크린이, 터치스크린보다는 반응이 빠른 기기가 유리합니다.</li>
                        <li>3회 중 첫 판이 가장 느린 경우가 많으니, 두 번째·세 번째 판에 집중해 보세요.</li>
                        <li>화면 밝기와 주변 조명을 적당히 맞추고, 손가락을 화면 가까이에 두세요.</li>
                    </ul>
                </div>
            </section>

      <RelatedContent game="reaction" />
        </div>
    );
};

export default ReactionContent;
