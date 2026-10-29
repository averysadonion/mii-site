import { Link } from 'react-router'
import { identity } from '../../data/identity'
import { useClock } from '../../hooks/useClock'
import styles from './BottomDock.module.css'

/**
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
*/

/**
 * The bottom dock: Home on the left, live clock in the centre, Contact on the
 * right.
 *
 * `Intl.DateTimeFormat` with `undefined` as the locale uses the visitor's own
 * locale and timezone, so the clock is correct wherever they are. The
 * formatters are created once at module level rather than on every render,
 * because building them is comparatively expensive.
 *
 *
 */

// define dock svg coords
const DOCK_EDGE = [
  'M 0 4',
  'L 273 4',
  'C 315 4, 333 48, 374 48',
  'L 826 48',
  'C 867 48, 885 4, 927 4',
  'L 1200 4',
].join(' ')

const DOCK_FILL = `${DOCK_EDGE} L 1200 120 L 0 120 Z`

function getDateTime(date: Date) {
  let time = date.getHours() + ':' + date.getMinutes().toString().padStart(2, '0')
  let dayList = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
  let monthNames = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12']
  let dayName = dayList[date.getDay()]
  let monthName = monthNames[date.getMonth()]
  let today = `${dayName} ${date.getDate()}/${monthName}`
  return [time, today]
}

export function BottomDock() {
  const now = useClock()
  const [time, today] = getDateTime(now)
  return (
    <footer className={styles.dock}>
      {
        <svg
          className={styles.curve}
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path className={styles.curveFill} d={DOCK_FILL} />
          <path className={styles.curveEdge} d={DOCK_EDGE} vectorEffect="non-scaling-stroke" />
        </svg>
      }

      <Link to="/" className={styles.control}>
        Home
      </Link>
      <time className={styles.clock} dateTime={now.toISOString()}>
        <span className={styles.time}>{time}</span>
        <span className={styles.date}>{today}</span>
      </time>

      {/*
       * A plain <a>, not React Router's <Link>: mailto: opens the visitor's
       * email app rather than a page in this site, so there is nothing for the
       * router to navigate to.
       */}
      <a
        href={`mailto:${identity.email}`}
        className={styles.control}
        aria-label={`Email ${identity.name}`}
      >
        Contact
      </a>
    </footer>
  )
}
