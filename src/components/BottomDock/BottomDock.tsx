import { Mail } from 'lucide-react'
import { useId } from 'react'
import { Link } from 'react-router'
import { identity } from '../../data/identity'
import { useClock } from '../../hooks/useClock'
import roundButton from '../../styles/roundButton.module.css'
import { HomeMark } from '../HomeMark/HomeMark'
import styles from './BottomDock.module.css'

/*
 * Both dock buttons: the shared glossy look (roundButton) plus the dock's own
 * size and stacking (styles.control).
 */
const controlClass = `${roundButton.roundButton} ${styles.control}`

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

/*
 * The edge again, run 60 units past both sides of the viewBox, for the blurred
 * shadow. A blur averages each point with its neighbours, so a line that stops
 * exactly at the edge would fade out there, blurring into the empty space
 * beyond. Overshooting keeps the shadow even right to the screen edges; the
 * overshoot itself is cut off along with everything else outside the viewBox.
 */
const DOCK_SHADOW = `M -60 4 ${DOCK_EDGE.replace('M', 'L')} L 1260 4`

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
  /*
   * Ids for the SVG's gradient, clip path and blur. An SVG id is global to the
   * whole page, not scoped to this component, so a hard-coded id would clash
   * if the dock ever rendered twice. useId gives an id that's unique per
   * instance and identical on every render; the suffixes make one per use.
   */
  const id = useId()
  const gradientId = `${id}-gradient`
  const clipId = `${id}-clip`
  const blurId = `${id}-blur`
  return (
    <footer className={styles.dock}>
      {
        <svg
          className={styles.curve}
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            {/*
             * x1/y1 → x2/y2 is the gradient's direction, in fractions of the
             * filled shape's own box: (0, 0) top to (0, 1) bottom. Lightest
             * at 0.5, level with the buttons (which are centred in the dock),
             * and a little darker above and below.
             */}
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className={styles.dockTop} />
              <stop offset="0.5" className={styles.dockMid} />
              <stop offset="1" className={styles.dockBottom} />
            </linearGradient>

            {/* The dock's own shape, used to trim the shadow below. */}
            <clipPath id={clipId}>
              <path d={DOCK_FILL} />
            </clipPath>

            {/*
             * A soft blur. The filter region is set by hand to cover the
             * whole viewBox plus the shadow's overshoot (userSpaceOnUse).
             * The default region is only a little bigger than the blurred
             * shape's outline, which would chop the blur off flat under the
             * dip.
             */}
            <filter
              id={blurId}
              filterUnits="userSpaceOnUse"
              x="-60"
              y="0"
              width="1320"
              height="120"
            >
              <feGaussianBlur stdDeviation="7" />
            </filter>
          </defs>

          {/* 1. The base gradient. */}
          <path d={DOCK_FILL} fill={`url(#${gradientId})`} />

          {/*
           * 2. The shadow under the edge: a thick, blurred copy of the edge
           * line, clipped to the dock's shape. The line is centred on the
           * edge, so the clip removes the half above it and leaves a soft
           * dark band just below, following the curve down into the dip and
           * back up. A plain gradient can't do that, because it runs
           * straight down the box and ignores the curve.
           */}
          <path
            className={styles.edgeShadow}
            d={DOCK_SHADOW}
            clipPath={`url(#${clipId})`}
            filter={`url(#${blurId})`}
          />

          {/* 3. The cyan line on top. */}
          <path className={styles.curveEdge} d={DOCK_EDGE} vectorEffect="non-scaling-stroke" />
        </svg>
      }

      {/*
       * Icon-only, so the label has to come from aria-label: without it a
       * screen reader would announce an unnamed "link". The icons themselves
       * are aria-hidden, because the label already says what they mean.
       */}
      {/*
       * Each button sits in a .slot: the grooved tab that runs in from the
       * screen edge and wraps around it. Purely decorative, so a plain div.
       */}
      <div className={`${styles.slot} ${styles.slotStart}`}>
        <Link to="/" className={controlClass} aria-label="Home">
          <HomeMark className={styles.icon} aria-hidden="true" />
        </Link>
      </div>
      <time className={styles.clock} dateTime={now.toISOString()}>
        <span className={styles.time}>{time}</span>
        <span className={styles.date}>{today}</span>
      </time>

      {/*
       * A plain <a>, not React Router's <Link>: mailto: opens the visitor's
       * email app rather than a page in this site, so there is nothing for the
       * router to navigate to.
       */}
      <div className={`${styles.slot} ${styles.slotEnd}`}>
        <a
          href={`mailto:${identity.email}`}
          className={controlClass}
          aria-label={`Email ${identity.name}`}
        >
          <Mail className={styles.icon} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}
