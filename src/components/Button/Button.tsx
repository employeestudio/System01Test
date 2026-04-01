import { ButtonHTMLAttributes } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'tertiary'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  label: string
}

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
    'border-[var(--color-border-strong)]',
  ].join(' '),
  tertiary: [
    'bg-[var(--color-bg-action-tertiary-default)]',
    'text-[var(--color-text-action-tertiary)]',
    'hover:bg-[var(--color-bg-action-tertiary-hover)]',
    'active:bg-[var(--color-bg-action-tertiary-pressed)]',
    'border-transparent',
  ].join(' '),
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-[var(--spacing-sm)]  py-[var(--spacing-xs)]  text-xs  rounded-[var(--radius-sm)]',
  md: 'px-[var(--spacing-md)]  py-[var(--spacing-sm)]  text-sm  rounded-[var(--radius-md)]',
  lg: 'px-[var(--spacing-lg)]  py-[var(--spacing-md)]  text-base rounded-[var(--radius-md)]',
}

export function Button({
  variant = 'primary',
  size = 'md',
  label,
  className = '',
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled}
      className={[
        'inline-flex items-center justify-center font-medium border transition-colors cursor-pointer',
        'disabled:opacity-40 disabled:cursor-not-allowed',
        variantClasses[variant],
        sizeClasses[size],
        className,
      ].join(' ')}
    >
      {label}
    </button>
  )
}
