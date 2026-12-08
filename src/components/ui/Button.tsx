import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { ButtonVariant } from '../../types/domain';

interface BaseProps {
  variant?: ButtonVariant;
  size?: 'md' | 'sm';
  showArrow?: boolean;
  className?: string;
  children: ReactNode;
}

interface ButtonAsButton extends BaseProps {
  to?: undefined;
  href?: undefined;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
}

interface ButtonAsLink extends BaseProps {
  to: string;
  href?: undefined;
  onClick?: () => void;
}

interface ButtonAsAnchor extends BaseProps {
  href: string;
  to?: undefined;
  external?: boolean;
  onClick?: () => void;
}

export type ButtonProps = ButtonAsButton | ButtonAsLink | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-hs-rose text-white hover:bg-hs-rose-dark border border-transparent',
  indigo:
    'bg-hs-indigo text-hs-surface hover:bg-hs-indigo-950 border border-transparent',
  light:
    'bg-hs-surface text-hs-indigo hover:bg-hs-surface-alt border border-transparent',
  glass:
    'bg-[rgba(248,247,250,0.20)] text-white border border-[rgba(248,247,250,0.28)] backdrop-blur-md hover:bg-[rgba(248,247,250,0.32)]',
  outline:
    'bg-transparent text-hs-indigo border border-hs-border hover:border-hs-indigo hover:bg-hs-surface-alt/60',
};

const SIZE_CLASSES = {
  md: 'h-12 px-5.5 text-[16px]',
  sm: 'h-[42px] px-4.5 text-[15px]',
};

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    showArrow = false,
    className = '',
    children,
  } = props;

  const classes = [
    'group inline-flex items-center justify-center gap-2 rounded-[2px] font-medium leading-none transition-colors duration-200 whitespace-nowrap cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed',
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ].join(' ');

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowUpRight
          className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (props.to !== undefined) {
    return (
      <Link to={props.to} onClick={props.onClick} className={classes}>
        {content}
      </Link>
    );
  }

  if (props.href !== undefined) {
    return (
      <a
        href={props.href}
        onClick={props.onClick}
        target={props.external ? '_blank' : undefined}
        rel={props.external ? 'noopener noreferrer' : undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      className={classes}
    >
      {content}
    </button>
  );
}
