import { useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { scrollToAnchor } from '../../components/layout/anchorScroll'
import ButtonLink from '../../components/ui/ButtonLink'
import { AlertIcon, CheckIcon, PhoneIcon } from '../../components/ui/icons'
import { CLINIC } from '../../data/clinic'
import { BOOKING_FORM_ID } from '../../data/nav'
import { useNow } from '../../hooks/useNow'
import { DOCTOR_OPTIONS, getPurpose, PURPOSES } from './bookingOptions'
import { clinicToday } from './dates'
import { parseBookingParams } from './prefill'
import { slotChoices } from './slots'
import { EMPTY_BOOKING, type BookingErrors, type BookingValues } from './types'
import { validate } from './validate'
import { bookingServiceTitle, bookingWhatsAppUrl, buildBookingMessage } from './whatsapp'
import styles from './BookingForm.module.css'

/*
 * The Contact page's appointment request form.
 * - Starts from the URL (?doctor / ?service / ?topic=talk, see prefill.ts).
 * - Checks everything on submit (validate.ts). After that first submit, a field is
 *   re-checked whenever it changes, so its error clears as soon as it's fixed.
 * - A valid request opens WhatsApp with a ready-written message (whatsapp.ts), or, while
 *   no WhatsApp number is set up, shows the clinic's phone number and the message to copy.
 * Nothing is sent to a server or stored.
 */

/** The form's fields (BookingValues.service isn't a field: it only comes from the URL). */
type Field = Exclude<keyof BookingValues, 'service'>

/** Order of the fields on screen, and so of the error summary. */
const FIELDS: readonly Field[] = ['name', 'phone', 'email', 'doctor', 'purpose', 'date', 'time']

// Element ids. A field's control is `book-<field>`; the block around it (label + control +
// error), which the error summary scrolls to, is `book-<field>-field`. The time slots'
// <fieldset> is that block and has id `book-time`.
const controlId = (field: Field) => `book-${field}`
const blockId = (field: Field) => (field === 'time' ? 'book-time' : `book-${field}-field`)
const errorId = (field: Field) => `book-${field}-error`
const DATE_HINT_ID = 'book-date-hint'
const TIME_NOTE_ID = 'book-time-note'

/** What the card shows: the form, or one of the two panels after a valid request. */
type Status =
  | { kind: 'editing' }
  | { kind: 'sent'; url: string; message: string } // WhatsApp opened
  | { kind: 'call'; message: string } // no WhatsApp number set up yet: call instead

/** Which element to focus after the next render (see the effect in BookingForm). */
type FocusTarget = 'summary' | 'panel' | 'name'

/** How long "Copied" stays on screen. */
const COPY_NOTE_MS = 4000

/** aria-describedby for a control: its hint (if any) and, while there's one, its error. */
function describedBy(field: Field, errors: BookingErrors, hintId?: string): string | undefined {
  return [hintId, errors[field] && errorId(field)].filter(Boolean).join(' ') || undefined
}

function FieldError({ field, errors }: { field: Field; errors: BookingErrors }) {
  const message = errors[field]
  if (!message) return null
  return (
    <p id={errorId(field)} className={styles.error}>
      <AlertIcon size={16} className={styles.errorIcon} />
      {message}
    </p>
  )
}

/** A block of label + control + error (the time slots build their own, as a fieldset). */
function FieldBlock({ field, label, children }: { field: Field; label: ReactNode; children: ReactNode }) {
  return (
    <div id={blockId(field)} className={styles.field}>
      <label htmlFor={controlId(field)} className={styles.label}>
        {label}
      </label>
      {children}
    </div>
  )
}

export default function BookingForm({ className = '' }: { className?: string }) {
  const [searchParams] = useSearchParams()
  // The URL is read once, when the page opens: later URL changes don't wipe what was typed.
  const [values, setValues] = useState<BookingValues>(() => parseBookingParams(searchParams))
  const [errors, setErrors] = useState<BookingErrors>({})
  // Once the patient has tried to submit, fields are re-checked as they change.
  const [submitted, setSubmitted] = useState(false)
  // Fields listed in the error summary: those with errors at the last submit. Fixed ones
  // drop out of the list; new errors only show by their field (the summary doesn't grow).
  const [summaryFields, setSummaryFields] = useState<readonly Field[]>([])
  const [status, setStatus] = useState<Status>({ kind: 'editing' })
  const [copyNote, setCopyNote] = useState('')

  // The clock ticks every 30 s, so today's past slots drop out while the page is open.
  const now = useNow()
  const slots = slotChoices(values.date, now)

  const summaryRef = useRef<HTMLDivElement>(null)
  const panelHeadingRef = useRef<HTMLHeadingElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const focusNext = useRef<FocusTarget | null>(null)
  const copyTimer = useRef<number | undefined>(undefined)

  // Move focus once the element it's meant for has rendered (the summary after a failed
  // submit, a panel's heading after a valid one, the name field after "Start a new request").
  // Scrolled with scrollToAnchor rather than by focus(), so it lands below the sticky header:
  // the summary itself, otherwise the top of the card (whose height has just changed).
  useEffect(() => {
    const target = focusNext.current
    if (!target) return
    focusNext.current = null
    const el = { summary: summaryRef, panel: panelHeadingRef, name: nameRef }[target].current
    const scrollTo = target === 'summary' ? el : document.getElementById(BOOKING_FORM_ID)
    el?.focus({ preventScroll: true })
    if (scrollTo) scrollToAnchor(scrollTo)
  })

  // Don't leave the "Copied" timer running after the page is left.
  useEffect(() => () => window.clearTimeout(copyTimer.current), [])

  /** Changes one field and, after the first submit, re-checks it (and time, when the date changes). */
  function update<F extends Field>(field: F, value: BookingValues[F]) {
    const next: BookingValues = { ...values, [field]: value }
    // A new date can take the chosen time away (e.g. today, once it has passed): drop it.
    if (field === 'date' && next.time && !slotChoices(next.date, new Date()).some((s) => s.value === next.time)) {
      next.time = ''
    }
    setValues(next)

    if (submitted) {
      const fresh = validate(next, new Date())
      const recheck: readonly Field[] = field === 'date' ? ['date', 'time'] : [field]
      setErrors((previous) => {
        const updated = { ...previous }
        for (const f of recheck) {
          if (fresh[f]) updated[f] = fresh[f]
          else delete updated[f]
        }
        return updated
      })
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const found = validate(values, new Date())
    setSubmitted(true)
    setErrors(found)

    const failed = FIELDS.filter((field) => found[field])
    if (failed.length > 0) {
      setSummaryFields(failed)
      focusNext.current = 'summary'
      return
    }

    const message = buildBookingMessage(values)
    const url = bookingWhatsAppUrl(values)
    if (url) {
      // Opened here, in the submit's click, so pop-up blockers allow it. On a phone the
      // wa.me link hands over to the WhatsApp app.
      window.open(url, '_blank', 'noopener')
      setStatus({ kind: 'sent', url, message })
    } else {
      setStatus({ kind: 'call', message })
    }
    focusNext.current = 'panel'
  }

  /** Error summary link: scroll the field's block under the header, then focus its control. */
  function goToField(event: MouseEvent<HTMLAnchorElement>, field: Field) {
    event.preventDefault()
    const block = document.getElementById(blockId(field))
    const control =
      field === 'time'
        ? document.querySelector<HTMLInputElement>('input[name="time"]:checked') ??
          document.querySelector<HTMLInputElement>('input[name="time"]')
        : document.getElementById(controlId(field))
    // Focus first, then scroll: Chrome's date input scrolls itself into view on focus even
    // with preventScroll, which would cut the smooth scroll short.
    control?.focus({ preventScroll: true })
    if (block) scrollToAnchor(block)
  }

  async function copyMessage(message: string) {
    try {
      await navigator.clipboard.writeText(message)
      setCopyNote('Copied')
    } catch {
      setCopyNote("Sorry, copying didn't work in this browser.")
    }
    window.clearTimeout(copyTimer.current)
    copyTimer.current = window.setTimeout(() => setCopyNote(''), COPY_NOTE_MS)
  }

  function startOver() {
    setValues(EMPTY_BOOKING)
    setErrors({})
    setSubmitted(false)
    setSummaryFields([])
    setCopyNote('')
    setStatus({ kind: 'editing' })
    focusNext.current = 'name'
  }

  // Only fields that still have an error stay in the summary.
  const summary = summaryFields.filter((field) => errors[field])
  const serviceTitle = bookingServiceTitle(values)

  /** "Copy message" + its polite status line (announced as it changes). */
  const copyRow = (message: string) => (
    <div className={styles.copyRow}>
      <button type="button" className={styles.secondaryButton} onClick={() => copyMessage(message)}>
        Copy message
      </button>
      <p role="status" className={styles.copyNote}>
        {copyNote}
      </p>
    </div>
  )

  const startOverButton = (
    <button type="button" className={styles.textButton} onClick={startOver}>
      Start a new request
    </button>
  )

  return (
    <section id={BOOKING_FORM_ID} aria-labelledby="book-title" className={`${styles.card} ${className}`}>
      <h2 id="book-title" className={`h ${styles.title}`}>
        Request an appointment
      </h2>

      {status.kind === 'sent' && (
        <div className={styles.panel}>
          <span className={`tone-mint ${styles.panelIcon}`} aria-hidden="true">
            <CheckIcon size={26} />
          </span>
          <h3 ref={panelHeadingRef} tabIndex={-1} className={`h ${styles.panelTitle}`}>
            Almost done: tap Send in WhatsApp
          </h3>
          <p className={styles.panelText}>
            WhatsApp should have opened with your request. Once you send it, the clinic will call you to confirm your
            slot.
          </p>
          <a href={status.url} target="_blank" rel="noopener noreferrer" className={styles.whatsappLink}>
            Open WhatsApp again<span className="sr-only"> (opens in a new tab)</span>{' '}
            <span className="arr" aria-hidden="true">→</span>
          </a>
          {copyRow(status.message)}
          <p className={styles.panelSmall}>
            Didn&apos;t work? Call <a href={CLINIC.phone.href}>{CLINIC.phone.display}</a>
          </p>
          {startOverButton}
        </div>
      )}

      {status.kind === 'call' && (
        <div className={styles.panel}>
          <span className={`tone-peach ${styles.panelIcon} ${styles.panelIconPeach}`} aria-hidden="true">
            <PhoneIcon size={26} />
          </span>
          <h3 ref={panelHeadingRef} tabIndex={-1} className={`h ${styles.panelTitle}`}>
            Online requests aren&apos;t set up yet
          </h3>
          <p className={styles.panelText}>Please call the clinic and we&apos;ll book your slot.</p>
          <ButtonLink href={CLINIC.phone.href} variant="primary" size="lg" icon={<PhoneIcon size={20} />} className={styles.callButton}>
            Call {CLINIC.phone.display}
          </ButtonLink>
          <h4 className={styles.requestTitle}>Your request</h4>
          <p className={styles.messageBox}>{status.message}</p>
          {copyRow(status.message)}
          {startOverButton}
        </div>
      )}

      {status.kind === 'editing' && (
        <>
          {serviceTitle && (
            <p className={`tone-mint ${styles.servicePill}`}>
              For: <strong>{serviceTitle}</strong>
            </p>
          )}

          {/* noValidate: the browser's own bubbles are off; validate.ts does the checking. */}
          <form noValidate onSubmit={handleSubmit} className={styles.form}>
            {summary.length > 0 && (
              <div ref={summaryRef} tabIndex={-1} role="alert" className={styles.summary}>
                <p className={styles.summaryTitle}>
                  Please fix {summary.length} {summary.length === 1 ? 'thing' : 'things'}:
                </p>
                <ul className={styles.summaryList}>
                  {summary.map((field) => (
                    <li key={field}>
                      <a href={`#${controlId(field)}`} onClick={(event) => goToField(event, field)}>
                        {errors[field]}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <FieldBlock field="name" label="Full name">
              <input
                ref={nameRef}
                id={controlId('name')}
                name="name"
                type="text"
                autoComplete="name"
                className={styles.input}
                value={values.name}
                onChange={(e) => update('name', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={describedBy('name', errors)}
              />
              <FieldError field="name" errors={errors} />
            </FieldBlock>

            <div className={styles.pair}>
              <FieldBlock field="phone" label="Phone number">
                <input
                  id={controlId('phone')}
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="+91"
                  className={styles.input}
                  value={values.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  aria-required="true"
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={describedBy('phone', errors)}
                />
                <FieldError field="phone" errors={errors} />
              </FieldBlock>

              <FieldBlock
                field="email"
                label={
                  <>
                    Email <span className={styles.optional}>(optional)</span>
                  </>
                }
              >
                <input
                  id={controlId('email')}
                  name="email"
                  type="email"
                  autoComplete="email"
                  className={styles.input}
                  value={values.email}
                  onChange={(e) => update('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={describedBy('email', errors)}
                />
                <FieldError field="email" errors={errors} />
              </FieldBlock>
            </div>

            <FieldBlock field="doctor" label="Who would you like to see?">
              <select
                id={controlId('doctor')}
                name="doctor"
                className={`${styles.input} ${styles.select}`}
                value={values.doctor}
                onChange={(e) => update('doctor', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.doctor)}
                aria-describedby={describedBy('doctor', errors)}
              >
                <option value="" disabled>
                  Choose a doctor
                </option>
                {DOCTOR_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <FieldError field="doctor" errors={errors} />
            </FieldBlock>

            <FieldBlock field="purpose" label="Purpose of visit">
              <select
                id={controlId('purpose')}
                name="purpose"
                className={`${styles.input} ${styles.select}`}
                value={values.purpose}
                onChange={(e) => update('purpose', getPurpose(e.target.value)?.value ?? '')}
                aria-required="true"
                aria-invalid={Boolean(errors.purpose)}
                aria-describedby={describedBy('purpose', errors)}
              >
                <option value="" disabled>
                  Choose a purpose
                </option>
                {PURPOSES.map((purpose) => (
                  <option key={purpose.value} value={purpose.value}>
                    {purpose.label}
                  </option>
                ))}
              </select>
              <FieldError field="purpose" errors={errors} />
            </FieldBlock>

            <FieldBlock field="date" label="Preferred date">
              <input
                id={controlId('date')}
                name="date"
                type="date"
                min={clinicToday(now)}
                className={`${styles.input} ${styles.date}`}
                value={values.date}
                onChange={(e) => update('date', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.date)}
                aria-describedby={describedBy('date', errors, DATE_HINT_ID)}
              />
              <p id={DATE_HINT_ID} className={styles.hint}>
                Closed on Sundays
              </p>
              <FieldError field="date" errors={errors} />
            </FieldBlock>

            {/* Real radio inputs, drawn as chips: Tab enters the group, the arrow keys move
                between slots. role="radiogroup" lets the group carry aria-invalid. */}
            <fieldset
              id={blockId('time')}
              role="radiogroup"
              aria-labelledby="book-time-legend"
              aria-required="true"
              aria-invalid={Boolean(errors.time)}
              aria-describedby={describedBy('time', errors, TIME_NOTE_ID)}
              className={`${styles.field} ${styles.fieldset}`}
            >
              <legend id="book-time-legend" className={styles.label}>
                Preferred time <span className={styles.legendNote}>· morning, 15-minute slots</span>
              </legend>

              {slots.length > 0 ? (
                <div className={styles.slots}>
                  {slots.map((slot) => (
                    <label key={slot.value} className={styles.slot}>
                      <input
                        type="radio"
                        name="time"
                        value={slot.value}
                        className={styles.radio}
                        checked={values.time === slot.value}
                        onChange={() => update('time', slot.value)}
                      />
                      {slot.label}
                    </label>
                  ))}
                </div>
              ) : (
                <p className={styles.noSlots}>No slots left today. Please choose another day.</p>
              )}

              <p id={TIME_NOTE_ID} className={styles.hint}>
                Evening appointments: please <a href={CLINIC.phone.href}>call the clinic</a>.
              </p>
              <FieldError field="time" errors={errors} />
            </fieldset>

            <button type="submit" className={styles.submit}>
              Request on WhatsApp <span className="arr" aria-hidden="true">→</span>
            </button>
            <p className={styles.privacy}>
              Your details go from your WhatsApp straight to the doctor. This website doesn&apos;t store them.
            </p>
          </form>
        </>
      )}
    </section>
  )
}
