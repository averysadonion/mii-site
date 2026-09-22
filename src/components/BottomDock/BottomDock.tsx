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
      {/*
       * ======================================================================
       * GUIDE (Batch 3a): the curved dock surface goes here, first child so it
       * sits behind everything. Position it absolutely to fill .dock, and give
       * it aria-hidden="true" — it is pure decoration.
       * ======================================================================
       *
       * THE SHAPE — high on the left, dipping through the centre, rising again
       * on the right, so the clock sits above the dip:
       *
       *   ─────────╮                            ╭─────────
       *            ╰────────────────────────────╯
       *      Home           2:07 PM            Contact
       *
       * SVG PATH SYNTAX — the `d` attribute is a string of commands:
       *   M x y                  move to, without drawing (starts the path)
       *   L x y                  line to
       *   C x1 y1 x2 y2 x y      cubic Bézier: 2 control points, then the end
       *   Z                      close the path back to the start
       *
       * The two control points in C are handles that pull the curve. For a
       * smooth S dropping from y=0 to y=40, put the first handle directly right
       * of the start and the second directly left of the end, each at its own
       * y — the curve then eases out and back in.
       *
       * USE TWO PATHS, not one:
       *   - a closed path (ending Z) filled with the dock gradient
       *   - an open path, the top edge only, stroked in var(--color-accent)
       * One path with both fill and stroke would outline the bottom and sides.
       *
       * TWO ATTRIBUTES THAT MATTER:
       *   preserveAspectRatio="none"  on the <svg>, so the curve stretches to
       *                               any viewport width
       *   vector-effect="non-scaling-stroke"  on the stroked path, or that
       *                               stretch squashes the cyan line unevenly
       */}

      <Link to="/" className={styles.control}>
        Home
      </Link>

      {/* <time> carries a machine-readable timestamp alongside the display
          text. aria-live is deliberately omitted: a clock that announces
          itself every second would make the page unusable with a screen
          reader. */}
      {/*
       * ======================================================================
       * GUIDE (Batch 3b): split the time so "PM" is NOT in the clock font.
       * ======================================================================
       *
       * DSEG7 is a seven-segment face — digits, not real letters. "PM" in it
       * looks broken. But timeFormat.format(now) returns "2:07 PM" as ONE
       * string, so you cannot style the pieces separately.
       *
       * The tool is formatToParts(), which returns typed pieces:
       *
       *   timeFormat.formatToParts(now)
       *   // [ {type:'hour',      value:'2'},
       *   //   {type:'literal',   value:':'},
       *   //   {type:'minute',    value:'07'},
       *   //   {type:'literal',   value:' '},
       *   //   {type:'dayPeriod', value:'PM'} ]
       *
       * Render everything except dayPeriod in var(--font-clock), and dayPeriod
       * in its own span using the body font.
       *
       * Keep aria-live OFF — a region announcing the time every second makes
       * the page unusable with a screen reader. The <time dateTime> below is
       * already the correct accessible representation.
       *
       * OPTIONAL POLISH: real LCDs show faint unlit segments. You can suggest
       * that by rendering "88:88" behind the live time in a very light colour.
       *
       * DO NOT modify src/hooks/useClock.ts — it already ticks once a second,
       * cleans up its interval, and uses the visitor's own locale and timezone.
       */}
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
