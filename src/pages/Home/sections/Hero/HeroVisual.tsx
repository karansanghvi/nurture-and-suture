import styles from './HeroVisual.module.css';
import doctorsImg from '../../../../nurture-suture-assets/illustrations/doctors-3d.webp';
import { ORBIT_BADGES, TWINKLES } from './heroData';
import { PulseIcon, HeartIcon, CrossIcon } from '../../../../components/ui/icons';
import FloatCard from '../../../../components/ui/FloatCard';

export default function HeroVisual() {
  return (
    // "para": the global scroll-driven parallax (wide screens, supporting browsers only)
    <div className={`para ${styles.stage}`}>
      {/* 1. Dashed ring, slowly rotating */}
        <svg className={`spin ${styles.layer}`} viewBox="0 0 520 520" aria-hidden="true">
            <circle
            cx="260" cy="260" r="246"
            fill="none"
            stroke="#9FD4D8"
            strokeWidth="2"
            strokeDasharray="10 12"
            />
        </svg>

        {/* 2. Two ripple rings, pulsing outward, offset in time */}
        <div className={`rip ${styles.ripple} ${styles.rippleAqua}`} aria-hidden="true" />
        <div className={`rip2 ${styles.ripple} ${styles.rippleCoral}`} aria-hidden="true" />

        {/* 3. Mint disc behind the doctors */}
        <div className={styles.disc} aria-hidden="true" />

        {/* 4. The doctors, gently floating */}
        <img
            className={`fl ${styles.doctors}`}
            src={doctorsImg}
            alt="Illustration of a female and a male doctor in white coats with stethoscopes"
            width={612}
            height={523}
            fetchPriority="high"
        />

        {/* Twinkling crosses */}
        {TWINKLES.map(({ id, tone }) => (
            <CrossIcon key={id} className={`tw ${styles.twinkle} ${styles[id]} ${styles[tone]}`} />
        ))}

        {/* 5. Orbit: the wrapper spins, each badge counter-spins so icons stay upright */}
        <div className={`spin ${styles.orbit}`} aria-hidden="true">
            {ORBIT_BADGES.map(({ position, Icon, tone }) => (
                <div
                    key={position}
                    className={`cspin ${styles.badge} ${styles[position]} ${styles[tone]}`}
                >
                    <Icon size={28} />
                </div>
            ))}
        </div>

        {/* Floating info cards */}
        <FloatCard
            Icon={PulseIcon}
            title="Gentle surgery"
            subtitle="General, GI and Laparoscopic"
            tone="mint"
            className={`bob ${styles.cardSurgery}`}
        />
        <FloatCard
            Icon={HeartIcon}
            title="Paediatric care"
            subtitle="Newborn to adolescent"
            tone="peach"
            className={`bob2 ${styles.cardPaed}`}
            iconClassName="beat"
        />
    </div>
  );
}