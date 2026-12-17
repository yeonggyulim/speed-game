import TestItem from "@molecules/TestItem";

const GameList: React.FC = () => {
  const testItems = [
    { title: "반응 속도 테스트", index: 1, src: "/reaction-speed-test.png", href: "/reaction" },
    { title: "1 to 25 스피드 터치", index: 2, src: "/number-touch.png", href: "/number-touch" },
    { title: "10초 감각 테스트", index: 3, src: "/ten-seconds.png", href: "/ten-seconds" },
    { title: "색깔 스트룹 테스트", index: 4, src: "/stroop.png", href: "/stroop" },
    { title: "순간 숫자 암기", index: 5, src: "/number-memory.png", href: "/number-memory" },
    { title: "스피드 타겟 터치", index: 6, src: "/target-tap.png", href: "/target-tap" },
    { title: "10초 광클 챌린지", index: 7, src: "/tap-speed.png", href: "/tap-speed" },
    { title: "리듬 박자 챌린지", index: 8, src: "/rhythm-beat.png", href: "/rhythm-beat" },
    { title: "청개구리 가위바위보", index: 9, src: "/rps-rush.png", href: "/rps-rush" },
    { title: "절대 색감 테스트", index: 10, src: "/color-spot.png", href: "/color-spot" },
    { title: "두더지 스피드 잡기", index: 11, src: "/mole-rush.png", href: "/mole-rush" },
    { title: "화살표 러시", index: 12, src: "/arrow-rush.png", href: "/arrow-rush" },
    { title: "암산 연산 러시", index: 13, src: "/math-rush.png", href: "/math-rush" },
    { title: "기억의 카드 짝맞추기", index: 14, src: "/card-match.png", href: "/card-match" },
    { title: "사이먼 패턴 기억", index: 15, src: "/simon-pattern.png", href: "/simon-pattern" },
  ];

  return (
    <div className="flex flex-wrap justify-center gap-6">
      {testItems.map((item) => (
        <TestItem key={item.index} title={item.title} src={item.src} href={item.href} />
      ))}
    </div>
  );
};

export default GameList;
