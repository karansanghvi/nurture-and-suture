import { useEffect, useState } from 'react'

/**
 * The current time, refreshed every `intervalMs` (default 30 s), so anything worked out
 * from it (e.g. today's remaining booking slots) stays right while the page is open.
 */
export function useNow(intervalMs = 30_000): Date {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs)
    return () => window.clearInterval(id)
  }, [intervalMs])

  return now
}
