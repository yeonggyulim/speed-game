interface ResultStatProps {
  label: string;
  value: string;
  className?: string;
}

const ResultStat: React.FC<ResultStatProps> = ({ label, value, className }) => {
  return (
    <div className={`rounded-lg bg-gray-900/60 px-3 py-2 ${className ?? ""}`}>
      <p className="text-xs text-gray-400">{label}</p>
      <p className="mt-1 text-lg font-bold">{value}</p>
    </div>
  );
};

export default ResultStat;
