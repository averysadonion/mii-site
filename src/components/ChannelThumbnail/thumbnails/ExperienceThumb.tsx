import { Briefcase } from 'lucide-react'
import { experience } from '../../../data/experience'
import styles from './ExperienceThumb.module.css'

/**
 * Experience channel thumbnail:
 *
 *   ┌──────────────────────────────┐
 *   │ Experience ▢ ▢ ▢ ▢ ▢ ▢ ▢ ←   │  the whole background: rows of
 *   │   ▢ ▢ ▢ ▢ ▢ ▢ ▢ ▢ ▢ →        │  company-logo squares sliding in
 *   │ ▢ ▢ ▢ ▢ ( 💼 ) ▢ ▢ ▢ ←       │  alternating directions, tilted away
 *   │   ▢ ▢ ▢ ▢ ▢ ▢ ▢ ▢ ▢ →        │  in perspective
 *   └──────────────────────────────┘  briefcase on a disc, centred
 *
 * The logos come straight from experience.ts, so a new role's logo joins the
 * grid automatically.
 */
const LOGOS = experience.flatMap((role) => (role.image ? [role.image.src] : []))

/** Enough rows to cover the tile top to bottom, even after the tilt. */
const ROWS = 5

/*
 * How many times the logo set repeats within ONE copy of a row. A copy must be
 * wider than the visible area, or empty space slides into view before the loop
 * restarts: 4 logos × 3 = 12 squares ≈ 580cqh, against ~360cqh visible.
 */
const REPEATS = 3

/**
 * One sliding row. `offset` rotates the logo order so neighbouring rows don't
 * line up the same logo in the same column.
 */
function LogoRow({ offset }: { offset: number }) {
  const sequence = Array.from(
    { length: LOGOS.length * REPEATS },
    (_, i) => LOGOS[(i + offset) % LOGOS.length],
  )

  return (
    // Each row a little slower than the one above, so the rows drift apart.
    <span className={styles.row} style={{ animationDuration: `${30 + offset * 4}s` }}>
      {/*
       * Two identical copies side by side. The row slides by exactly one copy
       * (-50%), at which point the second copy is where the first began, so
       * the loop restarts without a visible jump.
       */}
      {[0, 1].map((copy) => (
        <span key={copy} className={styles.copy}>
          {sequence.map((src, i) => (
            <span key={i} className={styles.square}>
              <img src={src} alt="" decoding="async" draggable={false} />
            </span>
          ))}
        </span>
      ))}
    </span>
  )
}

export function ExperienceThumb() {
  return (
    <span className={styles.thumb}>
      {LOGOS.length ? (
        <span className={styles.grid}>
          {Array.from({ length: ROWS }, (_, row) => (
            <LogoRow key={row} offset={row} />
          ))}
        </span>
      ) : null}

      <span className={styles.wash} />

      <span className={styles.badge}>
        <Briefcase className={styles.icon} />
      </span>
    </span>
  )
}
