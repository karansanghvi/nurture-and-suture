import { PlayIcon } from '../../../../components/ui/icons';
import Reveal from '../../../../components/ui/Reveal';
import { DOCTORS, MEDIA_CHANNELS, SOCIAL_LINKS } from '../../../../data/clinic';
import anchor from '../../sectionAnchor.module.css';
import styles from './MediaSection.module.css';

// Read from the data, so the link and the names follow any change there.
const youtube = SOCIAL_LINKS.find((link) => link.network === 'youtube');
const doctorNames = DOCTORS.map((doctor) => doctor.name).join(' and ');

/* "In the media": one teal panel with the text and YouTube link on the left and the
   TV channels on the right. id="media" is the hero jump link's target. */
export default function MediaSection() {
  return (
    <section id="media" aria-labelledby="media-title" className={`container ${styles.section} ${anchor.anchor}`}>
      <Reveal className={styles.panel}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>In the media</p>
          <h2 id="media-title" className={`h ${styles.title}`}>
            Trusted voices on national TV
          </h2>
          <p className={styles.text}>
            {doctorNames} have appeared on national news channels, discussing COVID-19 and how
            families can protect themselves.
          </p>
          {youtube && (
            <a className={styles.watch} href={youtube.href} target="_blank" rel="noopener noreferrer">
              <PlayIcon size={18} />
              Watch the TV clips
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          )}
        </div>

        <ul role="list" className={styles.channels}>
          {MEDIA_CHANNELS.map((channel) => (
            <li key={channel} className={`h ${styles.channel}`}>
              {channel}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
