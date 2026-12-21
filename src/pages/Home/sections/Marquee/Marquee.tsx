import { Fragment } from 'react';
import styles from './Marquee.module.css';
import { MARQUEE_ITEMS } from './marqueeData';

function Group ({ hidden = false }: { hidden?: boolean }) {
    return (
        <ul className={styles.group} aria-hidden={hidden || undefined}>
            {MARQUEE_ITEMS.map((item) => (
                <Fragment key={item}>
                    <li>{item}</li>
                    <li className={styles.sep} aria-hidden="true">✚</li>
                </Fragment>
            ))}
        </ul>
    )
}

export default function Marquee() {
  return (
    <>
      <section className={styles.wrap} aria-label="Clinic services">
        <div className={`marquee ${styles.band}`}>
            <div className={`h track ${styles.track}`}>
                <Group />
                <Group hidden />
            </div>
        </div>
      </section>
    </>
  )
}
