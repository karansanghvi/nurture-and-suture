// TEMPORARY test page for Steps 3–7. Deleted in Step 8 when real routes replace it.
import { useState } from 'react'
import Background, { type BackgroundVariant } from '../components/layout/Background'
import ChatLauncher from '../components/layout/ChatLauncher'
import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import ScrollProgress from '../components/layout/ScrollProgress'
import Reveal from '../components/ui/Reveal'
import s from './Playground.module.css'

const WORDS = ['surgery', 'vaccines', 'growth', 'newborns', 'surgery']

export default function Playground() {
  const [variant, setVariant] = useState<BackgroundVariant>('inner')

  return (
    // .page stands in for Layout until Step 8 (position: relative + isolation: isolate).
    <div className={s.page}>
    <ScrollProgress />
    <Background variant={variant} />
    <Header />
    <main className="container">
      <h1 className={`h ${s.title}`}>Animation playground</h1>

      <p className={s.toggle}>
        Background variant: <strong>{variant}</strong>{' '}
        <button type="button" onClick={() => setVariant(variant === 'home' ? 'inner' : 'home')}>
          Switch to {variant === 'home' ? 'inner' : 'home'}
        </button>
      </p>

      <div className={s.grid}>
        <figure className={s.cell}>
          <svg viewBox="0 0 100 100" className={s.svg} aria-hidden="true">
            <circle className="spin" cx="50" cy="50" r="40" fill="none" stroke="var(--aqua)" strokeWidth="3" strokeDasharray="6 8" />
          </svg>
          <figcaption>.spin</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 100 100" className={s.svg} aria-hidden="true">
            <circle className="cspin" cx="50" cy="50" r="40" fill="none" stroke="var(--coral)" strokeWidth="3" strokeDasharray="6 8" />
          </svg>
          <figcaption>.cspin</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 200 60" className={s.svg} aria-hidden="true">
            <path className="draw" d="M0 30 H60 L75 5 L90 55 L105 30 H200" fill="none" stroke="var(--coral)" strokeWidth="3" />
          </svg>
          <figcaption>.draw</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 200 60" className={s.svg} aria-hidden="true">
            <path className="stitch" d="M10 40 Q100 0 190 40" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" />
          </svg>
          <figcaption>.stitch</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 100 100" className={s.svg} aria-hidden="true">
            <ellipse className="blink" cx="50" cy="50" rx="22" ry="14" fill="var(--ink)" />
          </svg>
          <figcaption>.blink</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 100 100" className={s.svg} aria-hidden="true">
            <g className="sway">
              <line x1="50" y1="5" x2="50" y2="55" stroke="var(--ink-soft)" strokeWidth="2" />
              <circle cx="50" cy="68" r="14" fill="var(--aqua)" />
            </g>
          </svg>
          <figcaption>.sway</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 100 100" className={s.svg} aria-hidden="true">
            <rect className="wave" x="40" y="20" width="22" height="60" rx="11" fill="var(--blob-peach)" stroke="var(--coral-deep)" strokeWidth="2" />
          </svg>
          <figcaption>.wave</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 24 24" className={s.svg} aria-hidden="true">
            <path className="beat" d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6C19 16.5 12 21 12 21z" fill="var(--coral)" />
          </svg>
          <figcaption>.beat</figcaption>
        </figure>

        <figure className={s.cell}>
          <div className={`bob ${s.chip}`} />
          <figcaption>.bob</figcaption>
        </figure>

        <figure className={s.cell}>
          <div className={`bob2 ${s.chip}`} />
          <figcaption>.bob2</figcaption>
        </figure>

        <figure className={s.cell}>
          <div className={`fl ${s.chip}`} />
          <figcaption>.fl</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 100 100" className={s.svg} aria-hidden="true">
            <circle className="rip" cx="50" cy="50" r="40" fill="none" stroke="var(--aqua)" strokeWidth="3" />
            <circle className="rip2" cx="50" cy="50" r="40" fill="none" stroke="var(--aqua)" strokeWidth="3" />
            <circle cx="50" cy="50" r="12" fill="var(--teal)" />
          </svg>
          <figcaption>.rip + .rip2</figcaption>
        </figure>

        <figure className={s.cell}>
          <svg viewBox="0 0 100 100" className={s.svg} aria-hidden="true">
            <path className="tw" d="M50 15 L57 43 L85 50 L57 57 L50 85 L43 57 L15 50 L43 43 Z" fill="var(--aqua)" />
          </svg>
          <figcaption>.tw</figcaption>
        </figure>

        <figure className={s.cell}>
          <button type="button" className={`pulse ${s.btn}`}>
            Book <span className="arr">→</span>
          </button>
          <figcaption>.pulse + .arr</figcaption>
        </figure>

        <figure className={s.cell}>
          <div className={`lift ${s.card}`}>
            Hover me <span className="arr">→</span>
          </div>
          <figcaption>.lift</figcaption>
        </figure>

        <figure className={s.cell}>
          <p className={`h ${s.ticker}`}>
            Care for{' '}
            <span className={s.window}>
              <span className={`words ${s.list}`}>
                {WORDS.map((w, i) => (
                  <span key={i}>{w}</span>
                ))}
              </span>
            </span>
          </p>
          <figcaption>.words</figcaption>
        </figure>
      </div>

      <div className={`marquee ${s.marquee}`}>
        <div className="track">
          {[0, 1].map((copy) =>
            ['Paediatrics', 'Vaccination', 'Neonatal care', 'General surgery', 'Laparoscopy', 'Wound care'].map((t) => (
              <span key={`${copy}-${t}`} className={s.pill} aria-hidden={copy === 1}>
                {t}
              </span>
            )),
          )}
        </div>
      </div>
      <p className={s.note}>.marquee / .track (hover to pause)</p>

      <div className={s.teal}>
        <p className={`h out ${s.big}`}>Nurture &amp; Suture</p>
        <p className={s.note}>.out</p>
      </div>

      <p className={`h fill ${s.big}`}>
        Care that grows with your child, from first breath to first steps.
      </p>
      <p className={s.note}>.fill (Chrome: fills as you scroll. Firefox: solid teal)</p>

      {Array.from({ length: 14 }, (_, i) => (
        <Reveal key={i} className={s.block} delay={i % 2 ? 120 : 0}>
          Reveal block {i + 1}
        </Reveal>
      ))}
    </main>
    <Footer />
    <ChatLauncher />
    </div>
  )
}
