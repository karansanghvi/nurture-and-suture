import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { CLINIC, DOCTORS, SOCIAL_LINKS, type SocialNetwork } from '../../data/clinic'
import { NAV_ITEMS } from '../../data/nav'
import Reveal from '../ui/Reveal'
import styles from './Footer.module.css'

/** 24×24 stroke icons (the <svg> wrapper sets stroke, size and colour). */
const SOCIAL_ICONS: Record<SocialNetwork, ReactNode> = {
  facebook: <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />,
  instagram: (
    <>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </>
  ),
  youtube: (
    <>
      <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
      <path d="M9.75 15.02l5.75-3.27-5.75-3.27v6.54z" />
    </>
  ),
}

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.col}>
            <p className={`h ${styles.brand}`}>{CLINIC.name}</p>
            <p>{CLINIC.subtitle}</p>
            <p className={styles.tagline}>{CLINIC.tagline}</p>
          </div>

          <nav aria-labelledby="footer-explore" className={styles.col}>
            <h2 id="footer-explore" className={styles.heading}>Explore</h2>
            <ul role="list" className={styles.list}>
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={styles.link}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.col}>
            <h2 className={styles.heading}>Our doctors</h2>
            <ul role="list" className={styles.list}>
              {DOCTORS.map((doctor) => (
                <li key={doctor.name}>{doctor.name}</li>
              ))}
            </ul>
          </div>

          <div className={styles.col}>
            <h2 className={styles.heading}>Visit</h2>
            <address className={styles.address}>
              <a href={CLINIC.phone.href} className={styles.link}>
                {CLINIC.phone.display}
              </a>
              <span>{CLINIC.hours}</span>
            </address>

            <ul role="list" className={styles.socials}>
              {SOCIAL_LINKS.map((social) => {
                const external = social.href.startsWith('http')
                return (
                  <li key={social.network}>
                    <a
                      href={social.href}
                      className={styles.social}
                      aria-label={`${CLINIC.name} on ${social.label}${external ? ' (opens in a new tab)' : ''}`}
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        {SOCIAL_ICONS[social.network]}
                      </svg>
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>

        {/* Decorative repeat of the name, so hidden from screen readers. */}
        <Reveal as="p" className={`h out ${styles.wordmark}`} aria-hidden="true">
          {CLINIC.name}
        </Reveal>

        <div className={styles.bottom}>
          <p>
            © {year} {CLINIC.legalName}. All rights reserved.
          </p>
          <p>{CLINIC.certification}</p>
        </div>
      </div>
    </footer>
  )
}
