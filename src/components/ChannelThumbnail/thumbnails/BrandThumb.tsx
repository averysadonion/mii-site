import type { CSSProperties } from 'react'
import githubMark from '../../../assets/logos/github-black.svg'
import linkedinMark from '../../../assets/logos/linkedin.svg'
import linkedinLetters from '../../../assets/logos/linkedin-in.svg'
import styles from './BrandThumb.module.css'

/**
 * Thumbnails for the solid-colour brand tiles (GitHub, LinkedIn): the logo in
 * white on the left, and translucent squares drifting up the tile behind it.
 *
 * The tile's colour comes from `accent` in channels.ts, and the logo is painted
 * in `currentColor`, which the solid surface sets to white. So nothing here
 * hard-codes a brand colour.
 */

/*
 * One entry per rising square. `x` is the left edge as a % of the squares
 * layer, `size` is in cqh (see the stylesheet), and `delay` is how far into
 * its cycle the square starts, so they're already spread out on first paint
 * rather than all launching together.
 */
const SQUARES = [
  // Left of the logo
  { x: 3, size: 12, duration: 6.5, delay: 1.5, peak: 0.14 },
  { x: 14, size: 18, duration: 8, delay: 5, peak: 0.1 },
  { x: 26, size: 9, duration: 5.5, delay: 3, peak: 0.18 },
  // Behind the logo, mostly visible above and below it
  { x: 44, size: 10, duration: 7, delay: 6, peak: 0.12 },
  // Right of the logo
  { x: 62, size: 16, duration: 7, delay: 0, peak: 0.16 },
  { x: 72, size: 9, duration: 5.5, delay: 2, peak: 0.12 },
  { x: 82, size: 20, duration: 8, delay: 4.5, peak: 0.1 },
  { x: 92, size: 8, duration: 6, delay: 3.5, peak: 0.18 },
]

type BrandThumbProps = {
  /** Imported URL of the logo SVG. Only its shape is used; its colours are ignored. */
  logo: string
  /**
   * Optional second SVG whose shape is CUT OUT of the logo. LinkedIn's icon is
   * a blue square with a white "in"; as a one-colour stencil it would be a
   * plain square, so the letters are subtracted to let the tile show through.
   */
  cutout?: string
}

function BrandThumb({ logo, cutout }: BrandThumbProps) {
  const maskImage = cutout ? `url("${logo}"), url("${cutout}")` : `url("${logo}")`

  return (
    <span className={styles.thumb}>
      <span className={styles.squares}>
        {SQUARES.map((square) => (
          <span
            key={square.x}
            className={styles.square}
            style={
              {
                '--x': `${square.x}%`,
                '--size': `${square.size}cqh`,
                '--peak': square.peak,
                animationDuration: `${square.duration}s`,
                animationDelay: `-${square.delay}s`,
              } as CSSProperties
            }
          />
        ))}
      </span>
      <span className={styles.logo} style={{ maskImage }} />
    </span>
  )
}

export function GitHubThumb() {
  return <BrandThumb logo={githubMark} />
}

export function LinkedInThumb() {
  return <BrandThumb logo={linkedinMark} cutout={linkedinLetters} />
}
