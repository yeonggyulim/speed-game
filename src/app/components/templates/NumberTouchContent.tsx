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
          <Text className="text-sm text-gray-400">
            5×5 타일의 숫자를 1부터 25까지 순서대로 누르면 끝. 순서를 건너뛰거나 이미 누른 타일을
            다시 누르면 0.5초 패널티가 붙습니다. 10~30초면 한 판이 끝나니 이동 중이나 잠깐 쉬는
            시간에 가볍게 도전해 보세요. 기록은 이 브라우저에 저장되어 내 최고 기록과 비교할 수 있고,
            결과 화면에서 카카오톡이나 링크로 친구에게 공유할 수 있습니다.
          </Text>
        </div>
      </section>
    </div>
  );
};

export default NumberTouchContent;
