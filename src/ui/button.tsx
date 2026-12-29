import { Slot } from '@radix-ui/react-slot'
import type { ComponentProps } from 'react'

/* Списки допустимых значений — как свойства варианта у компонента в Figma */
export const BUTTON_VARIANTS = ['primary', 'secondary', 'ghost', 'danger'] as const
export const BUTTON_SIZES = ['sm', 'md', 'lg'] as const

/* Типы выводятся из списков: добавили значение в список — тип обновился сам */
export type ButtonVariant = (typeof BUTTON_VARIANTS)[number]
export type ButtonSize = (typeof BUTTON_SIZES)[number]

export type ButtonProps = ComponentProps<'button'> & {
  variant?: ButtonVariant
  size?: ButtonSize
  /** true — стили кнопки применяются к дочернему элементу (например, <a>) */
  asChild?: boolean
}

/* Общие стили: раскладка, фокус с клавиатуры, нажатие, отключённое состояние */
const BASE_STYLES = [
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium',
  'transition-colors select-none cursor-pointer',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
  'active:translate-y-px',
  'disabled:cursor-not-allowed disabled:opacity-50 disabled:active:translate-y-0',
].join(' ')

/* hover срабатывает только у включённых кнопок (not-disabled) */
const VARIANT_STYLES = {
  primary: 'bg-primary text-on-primary not-disabled:hover:bg-primary-hover',
  secondary: 'bg-secondary text-on-secondary not-disabled:hover:bg-secondary-hover',
  ghost: 'bg-transparent text-on-ghost not-disabled:hover:bg-ghost-hover',
  danger: 'bg-danger text-on-danger not-disabled:hover:bg-danger-hover',
} satisfies Record<ButtonVariant, string>

/* Высота не меньше 44px — минимальная зона нажатия */
const SIZE_STYLES = {
  sm: 'h-11 px-4 text-sm',
  md: 'h-12 px-6 text-base',
  lg: 'h-14 px-8 text-lg',
} satisfies Record<ButtonSize, string>

export const Button = ({
  variant = 'primary',
  size = 'md',
  asChild = false,
  className,
  type = 'button',
  ...props
}: ButtonProps) => {
  const classes = [BASE_STYLES, VARIANT_STYLES[variant], SIZE_STYLES[size], className]
    .filter(Boolean)
    .join(' ')

  if (asChild) {
    return <Slot className={classes} {...props} />
  }

  return <button type={type} className={classes} {...props} />
}
