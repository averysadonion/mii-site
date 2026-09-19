/**
 * Shared content types for the portfolio.
 *
 * Every piece of portfolio copy lives in a data file that conforms to one of
 * these shapes, so components never hard-code project or channel text.
 */

/**
 * How a channel behaves when activated.
 *
 * - `internal`     navigates to a route inside the app (uses `path`)
 * - `external`     opens another site in a new tab (uses `href`)
 * - `download`     opens or downloads a file such as the resume (uses `href`)
 * - `identity`     the name / tagline tile; renders branding, not navigation
 * - `placeholder`  an inert "coming soon" cell; not focusable, not clickable
 *
 * `identity` and `placeholder` extend the reference spec's three kinds so that
 * every cell of the grid, including the two non-navigable ones in the mockup,
 * lives in this file in display order.
 */
export type ChannelKind = 'internal' | 'external' | 'download' | 'identity' | 'placeholder'

/** One tile on the Wii-style menu grid. */
export type Channel = {
  /** Stable identifier, also used as the React list key. */
  id: string
  /** Visible tile heading, e.g. "About Me". */
  title: string
  kind: ChannelKind
  /** In-app route. Required when `kind` is "internal". */
  path?: string
  /** Destination URL. Required when `kind` is "external" or "download". */
  href?: string
  /** Key identifying which artwork this tile renders. */
  artwork: string
  /** Optional accent colour override for this tile. */
  accent?: string
  /** Screen-reader label, always present even when the artwork has text. */
  ariaLabel: string
  /** Marks a tile for extra visual emphasis on the grid. */
  featured?: boolean
}

/** One featured project, rendered as both a list entry and a detail view. */
export type Project = {
  /** URL segment, e.g. "x-tuner" for /projects/x-tuner. */
  slug: string
  name: string
  /** One-sentence description shown in the project index. */
  summary: string
  /** The problem or motivation behind the project. */
  problem: string
  /** What Hani specifically built or contributed. */
  contributions: string[]
  /** Concrete technical or measurable results. */
  outcomes: string[]
  technologies: string[]
  images: Array<{
    src: string
    alt: string
  }>
  repositoryUrl?: string
  demoUrl?: string
}
