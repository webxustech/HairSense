import type { Branch, BranchId } from '../../types/domain';

interface BranchSwitcherProps {
  branches: Branch[];
  activeBranchId: BranchId;
  onChange: (branchId: BranchId) => void;
  tone?: 'on-dark' | 'on-light';
  className?: string;
}

export function BranchSwitcher({
  branches,
  activeBranchId,
  onChange,
  tone = 'on-dark',
  className = '',
}: BranchSwitcherProps) {
  const trackClass =
    tone === 'on-dark'
      ? 'bg-hs-indigo-800 border-[rgba(248,247,250,0.14)]'
      : 'bg-hs-surface-alt border-hs-border';

  return (
    <div
      role="tablist"
      aria-label="Select HAIRSENSE Nigeria branch"
      className={`inline-grid w-full grid-cols-3 gap-1 rounded-[2px] border p-1 ${trackClass} ${className}`}
    >
      {branches.map((branch) => {
        const isActive = branch.id === activeBranchId;
        const activeClasses = 'bg-hs-rose text-white';
        const idleClasses =
          tone === 'on-dark'
            ? 'text-hs-muted-light hover:text-hs-surface'
            : 'text-hs-muted hover:text-hs-indigo';

        return (
          <button
            key={branch.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(branch.id)}
            className={`min-h-[38px] rounded-[2px] px-3 py-2 text-[14px] font-medium transition-colors duration-200 cursor-pointer ${
              isActive ? activeClasses : idleClasses
            }`}
          >
            {branch.city}
          </button>
        );
      })}
    </div>
  );
}
