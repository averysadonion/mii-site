import type { CSSProperties } from 'react'
import styles from './ResumeThumb.module.css'

/**
 * Resume channel thumbnail: a sheet of paper that writes itself.
 *
 *   ┌──────────────────────────────┐
 *   │ Resume     ┌────────┐        │  1. the page fades in
 *   │            │ ▬▬▬▬▬  │        │  2. its lines draw in, left to right,
 *   │            │ ▬▬▬    │        │     one after another
 *   │            │ ▬▬     │        │  3. it holds, then fades out
 *   │            │ ▬▬▬▬▬▬ │        │  4. the lines reset while it's invisible,
 *   │            └────────┘        │     and the cycle repeats
 *   └──────────────────────────────┘
 */

/**
 * Each line's width, top to bottom, as a % of the page's inner width. Kept to a
 * few thick strokes, like a document icon; the short last line ends the
 * "paragraph".
 */
const LINES = [100, 100, 100, 64]

/*
 * When each line starts drawing, as a fraction of the 8s cycle. The page has
 * finished fading in by 0.08; each line then starts 0.1 (0.8s) after the one
 * above, just as the previous one finishes, so the last one is done at 0.52,
 * well before the fade-out at 0.85.
 */
const FIRST_START = 0.12
const STAGGER = 0.1

export function ResumeThumb() {
  return (
    <span className={styles.thumb}>
      <span className={styles.page}>
        {/*
         * The page's outline and folded corner. The viewBox has the page's own
         * 0.77 proportions, so the SVG fills it without stretching the corner.
         */}
        <svg className={styles.sheet} viewBox="0 0 77 100">
          <path
            className={styles.body}
            d="M12 3H52L74 25V88Q74 97 65 97H12Q3 97 3 88V12Q3 3 12 3Z"
          />
          <path className={styles.fold} d="M52 3V18Q52 25 59 25H74" />
        </svg>
        {LINES.map((width, i) => (
          <span
            // Index keys are fine here: the list is fixed and never reorders.
            key={i}
            className={styles.line}
            style={
              {
                width: `${width}%`,
                '--start': FIRST_START + i * STAGGER,
              } as CSSProperties
            }
          />
        ))}
      </span>
    </span>
  )
}
