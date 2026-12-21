import { useEffect, useState } from 'react'
import styles from './ChatLauncher.module.css'

/** How long after page load the greeting bubble appears. */
const BUBBLE_DELAY_MS = 1500

/**
 * Floating chat button (bottom-right) with a one-time greeting bubble.
 * UI only for now: the button toggles `open`, but there's no chat panel yet.
 * It lives in Layout, so its state (bubble dismissed, open) survives route changes.
 */
export default function ChatLauncher() {
  const [open, setOpen] = useState(false)
  const [bubbleReady, setBubbleReady] = useState(false)
  const [bubbleDismissed, setBubbleDismissed] = useState(false)

  // Mount the bubble after a short delay, rather than hiding it with a CSS delay,
  // so its close button can't be focused while it's still invisible.
  useEffect(() => {
    const timer = window.setTimeout(() => setBubbleReady(true), BUBBLE_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  const showBubble = bubbleReady && !bubbleDismissed && !open

  return (
    <div className={styles.launcher}>
      {showBubble && (
        <div className={styles.bubble}>
          <p>
            <strong className={styles.greeting}>Hi! I&apos;m the clinic assistant.</strong>
            <span className={styles.hint}>Ask about timings, vaccines or surgery.</span>
          </p>
          <button
            type="button"
            className={styles.close}
            aria-label="Dismiss chat greeting"
            onClick={() => setBubbleDismissed(true)}
          >
            <svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      )}

      {/* TODO(chat panel): render the chat panel when `open`, then add
          aria-expanded={open} and aria-controls="<panel id>" to this button.
          The WhatsApp AI chat is wired in a later phase. */}
      <button
        type="button"
        className={styles.button}
        aria-label={open ? 'Close chat assistant' : 'Open chat assistant'}
        onClick={() => setOpen((value) => !value)}
      >
        <svg
          className={styles.icon}
          viewBox="0 0 24 24"
          width="28"
          height="28"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Speech bubble with three dots */}
          <path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9 9 0 0 1-3.8-.9L3 20.5l1.5-4.4A8.4 8.4 0 0 1 12 3.1a8.4 8.4 0 0 1 9 8.4z" />
          <path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" strokeWidth="2.6" />
        </svg>
      </button>
    </div>
  )
}
