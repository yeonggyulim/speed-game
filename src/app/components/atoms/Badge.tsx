interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ children, className }) => {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full border px-4 py-1 text-sm font-bold ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;
