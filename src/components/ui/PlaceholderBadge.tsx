interface PlaceholderBadgeProps {
  label?: string;
  className?: string;
}

export function PlaceholderBadge({
  label = 'PLACEHOLDER',
  className = '',
}: PlaceholderBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 border border-white/12 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#9a9aa6] uppercase ${className}`}
      title="Replace this placeholder entry in src/data/"
    >
      <span className="h-1 w-1 rounded-full bg-[#d4c4a8]/80" />
      {label}
    </span>
  );
}
