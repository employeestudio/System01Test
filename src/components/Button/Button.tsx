import { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  label: string
  iconLeft?: ReactNode
  iconRight?: ReactNode
}

// Figma: px-spacing-md py-spacing-sm, h-8 (32px), label-md-emph (12px Semi Bold)
// Secondary border uses border-subtle (not strong)
// Tertiary default has no background — transparent until hover/pressed
const variantClasses: Record<ButtonVariant, string> = {
  primary: [
    'bg-[var(--color-bg-action-primary-default)]',
    'text-[var(--color-text-action-primary)]',
    'hover:bg-[var(--color-bg-action-primary-hover)]',
    'active:bg-[var(--color-bg-action-primary-pressed)]',
    'border-transparent',
  ].join(' '),
  secondary: [
    'bg-[var(--color-bg-action-secondary-default)]',
    'text-[var(--color-text-action-secondary)]',
    'hover:bg-[var(--color-bg-action-secondary-hover)]',
    'active:bg-[var(--color-bg-action-secondary-pressed)]',
    'border-[var(--color-border-subtle)]',
  ].join(' '),
  tertiary: [
    'bg-transparent',
    'text-[var(--color-text-action-tertiary)]',
    'hover:bg-[var(--color-bg-action-tertiary-hover)]',
    'active:bg-[var(--color-bg-action-tertiary-pressed)]',
    'border-transparent',
  ].join(' '),
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-6  px-[var(--spacing-sm)]  text-[10px] rounded-[var(--radius-sm)]',
  md: 'h-8  px-[var(--spacing-md)]  text-xs     rounded-[var(--radius-md)]',
  lg: 'h-10 px-[var(--spacing-lg)]  text-sm     rounded-[var(--radius-md)]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  label,
  iconLeft,
  iconRight,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center font-semibold border transition-colors cursor-pointer',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
    >
      <span className="flex items-center gap-[var(--spacing-xs)]">
        {iconLeft && (
          <span className="flex items-center size-4 shrink-0">{iconLeft}</span>
        )}
        {label}
        {iconRight && (
          <span className="flex items-center size-4 shrink-0">{iconRight}</span>
        )}
      </span>
    </button>
  )
}
