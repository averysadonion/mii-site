import { useEffect, useState } from 'react'

/**
 * Returns the current time, re-rendering once per second.
 *
 * `useState(() => new Date())` uses a function so `new Date()` runs only on the
 * first render instead of on every one. The `useEffect` starts an interval when
 * the component mounts, and its returned function clears that interval when the
 * component unmounts — without that cleanup the timer would keep running
 * forever and leak.
 */
export function useClock(): Date {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(intervalId)
  }, [])

  return now
}
