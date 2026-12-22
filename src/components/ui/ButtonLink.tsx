import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './ButtonLink.module.css';

interface BaseProps {
  children: ReactNode;
  variant: 'primary' | 'secondary';
  /** 'lg' for the hero, 'md' (default) everywhere else */
  size?: 'md' | 'lg';
  /** Optional icon shown before the text (mark it decorative: icons are aria-hidden by default) */
  icon?: ReactNode;
  /** Extra classes, e.g. the global "pulse" ring */
  className?: string;
}

/* Exactly one of `to` or `href`. `never` on the other one makes passing both, or
   neither, a type error. */
type ButtonLinkProps = BaseProps &
  (
    | { /** Internal route: renders a react-router <Link> */ to: string; href?: never }
    | { /** External or tel:/mailto: link: renders a plain <a> */ href: string; to?: never }
  );

/** A link styled as a pill button (the Book / Call pair in the hero and CTA). */
export default function ButtonLink({
  children,
  variant,
  size = 'md',
  icon,
  className,
  to,
  href,
}: ButtonLinkProps) {
  const classes = [styles.button, styles[variant], styles[size], className].filter(Boolean).join(' ');
  const content = (
    <>
      {icon}
      {children}
    </>
  );

  return to !== undefined ? (
    <Link to={to} className={classes}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classes}>
      {content}
    </a>
  );
}
