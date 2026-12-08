interface TagPillProps {
  label: string;
  tone?: 'on-light' | 'on-dark';
  className?: string;
}

export function TagPill({ label, tone = 'on-light', className = '' }: TagPillProps) {
  const styles =
    tone === 'on-light'
      ? 'border-hs-border bg-hs-surface text-hs-indigo'
      : 'border-[rgba(248,247,250,0.18)] bg-[rgba(248,247,250,0.08)] text-hs-surface';

  return (
    <span
      className={`type-chip inline-flex items-center rounded-[2px] border px-3 py-2 ${styles} ${className}`}
    >
      {label}
    </span>
  );
}
