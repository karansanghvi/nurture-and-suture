import type { IconComponent } from '../../../../components/ui/icons';
import styles from './FloatCard.module.css';

interface FloatCardProps {
  Icon: IconComponent;
  title: string;
  subtitle: string;
  tone: 'mint' | 'peach';
  /** Positioning + float animation, passed in from the parent */
  className?: string;
  /** Extra class for the icon itself (e.g. the heartbeat) */
  iconClassName?: string;
}

export default function FloatCard({
    Icon, title, subtitle, tone, className = '', iconClassName = '',
}: FloatCardProps) {
  return (
    <div className={`${styles.card} ${className}`}>
      <span className={`tone-${tone} ${styles.tile} ${styles[tone]}`}>
        <Icon size={20} strokeWidth={2.2} className={iconClassName} />
      </span>
      <span className={styles.text}>
        <b className={styles.title}>{title}</b>
        <span className={styles.subtitle}>{subtitle}</span>
      </span>
    </div>
  )
}
