import { useId, type JSX, type ReactNode } from 'react'

export interface IconProps {
  /** Width and height in px. Default 24. */
  size?: number
  className?: string
  /** Outline icons only. Default 2. */
  strokeWidth?: number
  /** Accessible name. Without it the icon is decorative and hidden from screen readers. */
  title?: string
}

export type IconComponent = (props: IconProps) => JSX.Element

interface BaseIconProps extends IconProps {
  variant: 'outline' | 'filled'
  children: ReactNode
}

/** Shared <svg> wrapper: sizing, paint mode and accessibility live here, once. */
function BaseIcon({ size = 24, className, strokeWidth = 2, title, variant, children }: BaseIconProps) {
  const titleId = useId()

  const paint =
    variant === 'outline'
      ? {
          fill: 'none',
          stroke: 'currentColor',
          strokeWidth,
          strokeLinecap: 'round' as const,
          strokeLinejoin: 'round' as const,
        }
      : { fill: 'currentColor' }

  // Decorative: hidden from assistive tech and not focusable (old Edge/IE focused SVGs).
  // Titled: exposed as an image named by its <title>. aria-labelledby makes the name reliable everywhere.
  const a11y = title
    ? { role: 'img', 'aria-labelledby': titleId }
    : { 'aria-hidden': true, focusable: false }

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height={size}
      className={className}
      {...paint}
      {...a11y}
    >
      {title && <title id={titleId}>{title}</title>}
      {children}
    </svg>
  )
}

export function SyringeIcon(props: IconProps) {
  return (
    <BaseIcon variant="outline" {...props}>
      <path d="m18 2 4 4M17 7l3-3M19 9l-8.7 8.7a2 2 0 0 1-2.8 0l-.2-.2a2 2 0 0 1 0-2.8L16 6M9 11l4 4M5 19l-3 3" />
    </BaseIcon>
  )
}

export function PulseIcon(props: IconProps) {
  return (
    <BaseIcon variant="outline" {...props}>
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </BaseIcon>
  )
}

export function ChildIcon(props: IconProps) {
  return (
    <BaseIcon variant="outline" {...props}>
      <circle cx="12" cy="8" r="5" />
      <path d="M10 8h.01M14 8h.01M10.5 10.5c.8.6 2.2.6 3 0M6 21c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    </BaseIcon>
  )
}

export function StethoscopeIcon(props: IconProps) {
  return (
    <BaseIcon variant="outline" {...props}>
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </BaseIcon>
  )
}

export function CalendarCheckIcon(props: IconProps) {
  return (
    <BaseIcon variant="outline" {...props}>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4" />
    </BaseIcon>
  )
}

export function HeartIcon(props: IconProps) {
  return (
    <BaseIcon variant="filled" {...props}>
      <path d="M12 21s-7-4.4-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.6-9.5 9-9.5 9z" />
    </BaseIcon>
  )
}

/** The medical plus. */
export function CrossIcon(props: IconProps) {
  return (
    <BaseIcon variant="filled" {...props}>
      <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" />
    </BaseIcon>
  )
}
