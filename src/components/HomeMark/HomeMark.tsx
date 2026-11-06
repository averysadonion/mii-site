import type { SVGProps } from 'react'

/**
 * The "H" from favicon.svg, on its own, as an inline icon.
 *
 * Inline rather than an <img>, so it fills with `currentColor` and takes the
 * colour of whatever it sits in — the round button's grey, for the dock.
 *
 * The viewBox crops favicon.svg's 64 × 64 canvas down to a square around the
 * letter (which spans x 20–44, y 18–46), so the H fills the icon box instead
 * of floating in empty space. Extra props (className, aria-hidden, …) pass
 * straight through to the <svg>, as with Lucide's icons.
 */
export function HomeMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="18 18 28 28" fill="currentColor" {...props}>
      <path d="M20 18h7v11h10V18h7v28h-7V35H27v11h-7z" />
    </svg>
  )
}
