interface NumberTileProps {
  value: number;
  tapped: boolean;
  wrong: boolean;
  hidden: boolean;
  disabled: boolean;
  onTap: (value: number) => void;
}

const NumberTile: React.FC<NumberTileProps> = ({
  value,
  tapped,
  wrong,
  hidden,
  disabled,
  onTap,
}) => {
  const baseClass =
    "flex aspect-square select-none items-center justify-center rounded-xl border text-xl font-bold transition-colors duration-150 sm:rounded-2xl sm:text-2xl";
  const stateClass = wrong
    ? "border-red-400 bg-red-600 text-white"
    : tapped
      ? "border-blue-700/60 bg-blue-900/40 text-blue-300/40"
      : "border-gray-700 bg-gray-800 text-white hover:bg-gray-700 active:bg-gray-600";

  return (
    <button
      type="button"
      aria-label={hidden ? "숨겨진 숫자 타일" : `${value}번 타일`}
      disabled={disabled}
      onClick={() => onTap(value)}
      className={`${baseClass} ${stateClass} ${disabled ? "cursor-default" : "cursor-pointer touch-manipulation"}`}
    >
      {hidden ? <span className="text-gray-600">·</span> : value}
    </button>
  );
};

export default NumberTile;
