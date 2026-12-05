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
          <Text className="text-sm text-gray-400">
            타이머를 보지 말고 10.00초를 세어, 딱 맞는 순간에 STOP을 누르세요. 세 번의 도전에서
            목표와 얼마나 차이 났는지(오차)를 모두 더한 값으로 등급이 정해집니다. 시간은 화면에
            보이지 않으니 손가락 감각과 속으로 세는 리듬이 전부예요. 세 판이면 약 30초, 이동 중이나
            잠깐 쉬는 시간에 가볍게 도전해 보세요. 기록은 이 브라우저에 저장되어 최고 기록과 비교할
            수 있고, 결과 화면에서 카카오톡이나 링크로 친구에게 공유할 수 있습니다.
          </Text>
        </div>
      </section>
    </div>
  );
};

export default TenSecondsContent;
