import { useId } from 'react'
import type { ComponentProps } from 'react'

/* Список допустимых значений — как свойство варианта у компонента в Figma */
export const BADGE_VARIANTS = ['neutral', 'success', 'warning', 'danger'] as const

export type BadgeVariant = (typeof BADGE_VARIANTS)[number]

/* Два разрешённых состояния. TypeScript различает их по полю dismissible */
type BadgeDismissProps =
  /* Закрываемый: обработчик обязателен */
  | { dismissible: true; onDismiss: () => void }
  /* Обычный: обработчик передать нельзя (never — «значения быть не может») */
  | { dismissible?: false; onDismiss?: never }

export type BadgeProps = ComponentProps<'span'> & {
  variant?: BadgeVariant
} & BadgeDismissProps

const BASE_STYLES =
  'inline-flex h-7 items-center gap-1 rounded-full px-3 text-sm font-medium whitespace-nowrap'

const VARIANT_STYLES = {
  neutral: 'bg-neutral-subtle text-on-neutral-subtle',
  success: 'bg-success-subtle text-on-success-subtle',
  warning: 'bg-warning-subtle text-on-warning-subtle',
  danger: 'bg-danger-subtle text-on-danger-subtle',
} satisfies Record<BadgeVariant, string>

/* Крестик 20px, но невидимый слой after расширяет зону нажатия до 44px */
const DISMISS_STYLES = [
  'relative -mr-1 inline-flex size-5 items-center justify-center rounded-full',
  'cursor-pointer transition-colors hover:bg-current/15 active:bg-current/25',
  'focus-visible:outline-2 focus-visible:outline-focus-ring',
  "after:absolute after:-inset-3 after:content-['']",
].join(' ')

export const Badge = ({
  variant = 'neutral',
  dismissible,
  onDismiss,
  className,
  children,
  ...props
}: BadgeProps) => {
  const id = useId()
  const labelId = `${id}-label`
  const dismissId = `${id}-dismiss`
  const classes = [BASE_STYLES, VARIANT_STYLES[variant], className].filter(Boolean).join(' ')

  return (
    <span className={classes} {...props}>
      <span id={labelId}>{children}</span>
      {dismissible && (
        /* Скринридер прочитает «Убрать» вместе с текстом бейджа */
        <button
          type="button"
          id={dismissId}
          aria-label="Убрать"
          aria-labelledby={`${dismissId} ${labelId}`}
          className={DISMISS_STYLES}
          onClick={() => onDismiss()}
        >
          <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
            <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
    </span>
  )
}
