import type { ReactNode, SVGProps } from 'react';

/* ------------------------------------------------------------------ */
/* Shared types                                                        */
/* ------------------------------------------------------------------ */

export interface IconProps {
  /** Width and height in px (default 24) */
  size?: number;
  className?: string;
  /** Outline thickness (default 2). Ignored by filled icons. */
  strokeWidth?: number;
  /** Pass a title only when the icon carries meaning on its own */
  title?: string;
}

export type IconComponent = (props: IconProps) => ReactNode;

/* ------------------------------------------------------------------ */
/* Internal base: everything every icon shares                         */
/* ------------------------------------------------------------------ */

interface IconBaseProps extends IconProps {
  /** Filled icons use fill instead of stroke */
  filled?: boolean;
  children: ReactNode;
}

function IconBase({
  size = 24,
  className,
  strokeWidth = 2,
  title,
  filled = false,
  children,
}: IconBaseProps) {
  // Decorative icons are hidden from screen readers;
  // icons with a title are announced as images.
  const a11y: SVGProps<SVGSVGElement> = title
    ? { role: 'img' }
    : { 'aria-hidden': true, focusable: 'false' };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      className={className}
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={filled ? undefined : strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...a11y}
    >
      {title && <title>{title}</title>}
      {children}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/* Outline icons                                                       */
/* ------------------------------------------------------------------ */

export function SyringeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="m18 2 4 4M17 7l3-3M19 9l-8.7 8.7a2 2 0 0 1-2.8 0l-.2-.2a2 2 0 0 1 0-2.8L16 6M9 11l4 4M5 19l-3 3" />
    </IconBase>
  );
}

export function PulseIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </IconBase>
  );
}

export function ChildIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="8" r="5" />
      <path d="M10 8h.01M14 8h.01M10.5 10.5c.8.6 2.2.6 3 0M6 21c0-3.3 2.7-6 6-6s6 2.7 6 6" />
    </IconBase>
  );
}

export function StethoscopeIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M4.8 2.3A.3.3 0 1 0 5 2H4a2 2 0 0 0-2 2v5a6 6 0 0 0 6 6 6 6 0 0 0 6-6V4a2 2 0 0 0-2-2h-1a.2.2 0 1 0 .3.3" />
      <path d="M8 15v1a6 6 0 0 0 6 6 6 6 0 0 0 6-6v-4" />
      <circle cx="20" cy="10" r="2" />
    </IconBase>
  );
}

export function CalendarCheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="4" width="18" height="18" rx="3" />
      <path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4" />
    </IconBase>
  );
}

/* New for the services bento */

export function VeinsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M7 3c0 6 10 6 10 12s-10 6-10 6M17 3c0 6-10 6-10 12" />
    </IconBase>
  );
}

export function AllergyIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 22c4-3 6-6.5 6-10.5A6 6 0 0 0 12 5a6 6 0 0 0-6 6.5C6 15.5 8 19 12 22z" />
      <path d="M12 5V2" />
    </IconBase>
  );
}

export function PlusCircleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M8 12h8M12 8v8" />
    </IconBase>
  );
}

/** Speech bubble */
export function ChatIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </IconBase>
  );
}

/** Two people (a group / community) */
export function UsersIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="9" cy="8" r="3.5" />
      <circle cx="17" cy="9" r="2.5" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15 14.5c3 0 6 1.7 6 5.5" />
    </IconBase>
  );
}

/** Magnifier with a plus (examination / general surgery) */
export function SearchPlusIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-4-4M11 8v6M8 11h6" />
    </IconBase>
  );
}

/** Thyroid gland */
export function ThyroidIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 4c-3 0-6 3-6 7 0 3 2 5 4 5 1 0 2-1 2-2 0 1 1 2 2 2 2 0 4-2 4-5 0-4-3-7-6-7z" />
      <path d="M12 16v4" />
    </IconBase>
  );
}

/** Awareness ribbon (breast care) */
export function RibbonIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3a4 4 0 0 0-4 4c0 3 4 7 4 7s4-4 4-7a4 4 0 0 0-4-4z" />
      <path d="M9.5 12 6 21l3-1.5L11 21M14.5 12 18 21l-3-1.5L13 21" />
    </IconBase>
  );
}

/** Surgical stapler */
export function StaplerIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="3" y="8" width="18" height="8" rx="3" />
      <path d="M7 12h10M7 8V5h4" />
    </IconBase>
  );
}

/** Drop */
export function DropIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />
    </IconBase>
  );
}

/** Plus in a rounded square */
export function PlusSquareIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4" />
      <path d="M12 8v8M8 12h8" />
    </IconBase>
  );
}

/** Lungs (asthma / breathing) */
export function LungsIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 4v8M12 12c-2 0-3-2-5-2-2 0-3 3-3 7 0 2 1 3 3 3 3 0 5-2 5-5M12 12c2 0 3-2 5-2 2 0 3 3 3 7 0 2-1 3-3 3-3 0-5-2-5-5" />
    </IconBase>
  );
}

/** One person */
export function PersonIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="7" r="4" />
      <path d="M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7" />
    </IconBase>
  );
}

/** Feeding bottle */
export function BottleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M9 2h6M10 2v3.5a4 4 0 0 1-1 2.6A5 5 0 0 0 8 11v9a2 2 0 0 0 2 2h4a2 2 0 0 0 2-2v-9a5 5 0 0 0-1-2.9 4 4 0 0 1-1-2.6V2" />
    </IconBase>
  );
}

/** Apple (nutrition) */
export function AppleIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 7c-1-3-4-3-5-2s-3 3-2 8 4 8 7 7c3 1 6-2 7-7s-1-7-2-8-4-1-5 2z" />
      <path d="M12 7c0-2 1-4 3-4" />
    </IconBase>
  );
}

/** Tick (benefits on the service pages) */
export function CheckIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M20 6 9 17l-5-5" />
    </IconBase>
  );
}

/** Phone handset (Contact page call card) */
export function PhoneIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
    </IconBase>
  );
}

/** Map pin (Contact page address card) */
export function MapPinIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
      <circle cx="12" cy="9" r="2.5" />
    </IconBase>
  );
}

/** Clock (Contact page hours card) */
export function ClockIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </IconBase>
  );
}

/** Circle with "!" (form error messages) */
export function AlertIcon(props: IconProps) {
  return (
    <IconBase {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5.5M12 16.5h.01" />
    </IconBase>
  );
}

/* ------------------------------------------------------------------ */
/* Filled icons                                                        */
/* ------------------------------------------------------------------ */

export function HeartIcon(props: IconProps) {
  return (
    <IconBase {...props} filled>
      <path d="M12 21s-7-4.4-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.6-9.5 9-9.5 9z" />
    </IconBase>
  );
}

/** Filled play triangle (e.g. a "Watch the clips" link). */
export function PlayIcon(props: IconProps) {
  return (
    <IconBase {...props} filled>
      <path d="M8 5v14l11-7z" />
    </IconBase>
  );
}

export function CrossIcon(props: IconProps) {
  return (
    <IconBase {...props} filled>
      <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7z" />
    </IconBase>
  );
}