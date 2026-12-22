import type { CSSProperties } from 'react'
import miiImg from '../../../assets/media/about-me-channel-tile-small.webp'
import styles from './AboutThumb.module.css'

/**
 * About Me channel thumbnail:
 *
 *   ┌──────────────────────────────┐
 *   │ About Me   ◇        △        │  soft blue polygons drift slowly,
 *   │   ⬡     ( Mii )      ◇       │  fading in and out at their own pace,
 *   │      △  /     \   ⬠      ⬡   │  behind a large Mii, cropped at the
 *   └────────┴───────┴─────────────┘  waist by the tile's bottom edge
 *
 * The image is a trimmed, 720px-tall WebP of the Mii Creator's PNG export; the
 * full-size original is far heavier than a tile needs.
 */

type Shape = 'triangle' | 'diamond' | 'pentagon' | 'hexagon'
type Tone = 'blue' | 'cyan' | 'pale'

type Polygon = {
  shape: Shape
  tone: Tone
  /** Position of the top-left corner: x as % of the frame's width, y as % of its height. */
  x: number
  y: number
  /** Size in cqh (see the stylesheet). */
  size: number
  /** Starting angle, and how far it turns over one cycle, in degrees. */
  rotate: number
  spin: number
  /** Seconds per cycle, and how far into it to start (so they don't all pulse together). */
  duration: number
  delay: number
  /** Opacity at its brightest. */
  peak: number
}

/*
 * Hand-placed rather than random, so the layout is identical on every load and
 * nothing lands on top of the Mii's face. Left and right sides are balanced;
 * a couple sit behind the Mii for depth.
 */
const POLYGONS: Polygon[] = [
  {
    shape: 'hexagon',
    tone: 'pale',
    x: 4,
    y: 40,
    size: 34,
    rotate: 10,
    spin: 40,
    duration: 9,
    delay: 0,
    peak: 0.7,
  },
  {
    shape: 'triangle',
    tone: 'blue',
    x: 18,
    y: 8,
    size: 22,
    rotate: -15,
    spin: 60,
    duration: 7,
    delay: 2.5,
    peak: 0.45,
  },
  {
    shape: 'diamond',
    tone: 'cyan',
    x: 24,
    y: 62,
    size: 18,
    rotate: 0,
    spin: -45,
    duration: 8,
    delay: 5,
    peak: 0.5,
  },
  {
    shape: 'pentagon',
    tone: 'pale',
    x: 32,
    y: 22,
    size: 28,
    rotate: 20,
    spin: -30,
    duration: 10,
    delay: 7,
    peak: 0.6,
  },
  {
    shape: 'hexagon',
    tone: 'blue',
    x: 44,
    y: -10,
    size: 26,
    rotate: 0,
    spin: 30,
    duration: 11,
    delay: 3,
    peak: 0.3,
  },
  {
    shape: 'triangle',
    tone: 'cyan',
    x: 52,
    y: 66,
    size: 24,
    rotate: 30,
    spin: -50,
    duration: 9,
    delay: 6,
    peak: 0.4,
  },
  {
    shape: 'diamond',
    tone: 'pale',
    x: 62,
    y: 18,
    size: 30,
    rotate: 15,
    spin: 45,
    duration: 8,
    delay: 1,
    peak: 0.7,
  },
  {
    shape: 'pentagon',
    tone: 'blue',
    x: 72,
    y: 56,
    size: 22,
    rotate: -10,
    spin: 40,
    duration: 10,
    delay: 4,
    peak: 0.45,
  },
  {
    shape: 'triangle',
    tone: 'pale',
    x: 80,
    y: 6,
    size: 26,
    rotate: 45,
    spin: -60,
    duration: 9,
    delay: 8,
    peak: 0.7,
  },
  {
    shape: 'hexagon',
    tone: 'cyan',
    x: 88,
    y: 44,
    size: 20,
    rotate: 0,
    spin: 35,
    duration: 7,
    delay: 1.5,
    peak: 0.4,
  },
]

export function AboutThumb() {
  return (
    <span className={styles.thumb}>
      {POLYGONS.map((polygon, i) => (
        <span
          // Index keys are fine here: the list is fixed and never reorders.
          key={i}
          className={`${styles.polygon} ${styles[polygon.shape]} ${styles[polygon.tone]}`}
          style={
            {
              left: `${polygon.x}%`,
              top: `${polygon.y}%`,
              '--size': `${polygon.size}cqh`,
              '--rotate': `${polygon.rotate}deg`,
              '--spin': `${polygon.spin}deg`,
              '--peak': polygon.peak,
              animationDuration: `${polygon.duration}s`,
              // Negative, so each starts mid-cycle instead of waiting.
              animationDelay: `-${polygon.delay}s`,
            } as CSSProperties
          }
        />
      ))}

      <img className={styles.mii} src={miiImg} alt="" decoding="async" draggable={false} />
    </span>
  )
}
