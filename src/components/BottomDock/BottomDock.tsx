import { Link } from 'react-router'
import { useClock } from '../../hooks/useClock'
import styles from './BottomDock.module.css'

const timeFormat = new Intl.DateTimeFormat(undefined, {
  hour: 'numeric',
  minute: '2-digit',
})

const dateFormat = new Intl.DateTimeFormat(undefined, {
  weekday: 'short',
  month: 'short',
  day: 'numeric',
  year: 'numeric',
})

/**
 * The bottom dock: Home on the left, live clock in the centre, Contact on the
 * right.
 *
 * `Intl.DateTimeFormat` with `undefined` as the locale uses the visitor's own
 * locale and timezone, so the clock is correct wherever they are. The
 * formatters are created once at module level rather than on every render,
 * because building them is comparatively expensive.
 */
export function BottomDock() {
  const now = useClock()

  return (
    <footer className={styles.dock}>
      <Link to="/" className={styles.control}>
        Home
      </Link>

      {/* <time> carries a machine-readable timestamp alongside the display
          text. aria-live is deliberately omitted: a clock that announces
          itself every second would make the page unusable with a screen
          reader. */}
      <time className={styles.clock} dateTime={now.toISOString()}>
        <span className={styles.time}>{timeFormat.format(now)}</span>
        <span className={styles.date}>{dateFormat.format(now)}</span>
      </time>

      <Link to="/contact" className={styles.control}>
        Contact
      </Link>
    </footer>
  )
}
