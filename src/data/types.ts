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
  /**
   * This tile's accent. On a "light" tile it colours the icon; on a "solid"
   * tile it fills the whole surface. Any CSS colour, including a token
   * reference such as "var(--icon-slate)".
   */
  accent?: string
  /**
   * How `accent` is applied.
   * - `light` (default) white tile, accent-coloured icon
   * - `solid`           accent fills the tile and content flips to white
   * - `tint`            white fading into a pale wash of the accent
   */
  surface?: 'light' | 'solid' | 'tint'
  /** Screen-reader label, always present even when the artwork has text. */
  ariaLabel: string
  /** Marks a tile for extra visual emphasis on the grid. */
  featured?: boolean
}

/** One small icon link in a card's header row, e.g. a repo or store listing. */
/** Content for the About channel, rendered by AboutView. */
export type About = {
  /** Bio text, one string per paragraph. */
  bio: string[]
  /**
   * Mii-style avatar shown beside the bio, rendered as a PhotoCard.
   * Optional: the About channel renders the bio alone until this is set.
   */
  avatar?: Photo
}

/**
 * One photo in the Media channel, rendered by PhotoCard.
 *
 * `alt` and `caption` do different jobs:
 *   - `alt` (required) describes what the image SHOWS, for someone who can't see it
 *   - `caption` (optional) is the visible line underneath, giving context
 *
 * A caption like "UofTHacks 2025" says nothing about what is in the picture,
 * so it can't stand in for alt. Screen readers announce both, so avoid making
 * them say the same thing.
 */
export type Photo = {
  /** Stable identifier, used as the React list key. */
  id: string
  /**
   * Image URL. Media photos come from the Vercel Blob manifest (see
   * src/data/media.ts); the About avatar is an imported asset. Either way
   * it's just a URL string.
   */
  src: string
  /** For an animated src: a still to show visitors who prefer reduced motion. */
  still?: string
  alt: string
  caption?: string
}

/**
 * One Mii in the Friends channel.
 *
 * Its pictures aren't listed here: they are src/assets/friends/<id>.webp and
 * <id>.avif, made from a Mii Creator export by scripts/convert-mii.py.
 */
export type Friend = {
  /** Stable identifier: the React key, and the name of the picture files. */
  id: string
  name: string
  /** Optional line under the name in the bubble, e.g. "Software engineer". */
  role?: string
  /** Their website, opened in a new tab. */
  href: string
}

export type CardLink = {
  /** Accessible label, e.g. "X Tuner source on GitHub". Never just "link". */
  label: string
  href: string
  icon: string
}

/**
 * One content card. Used for BOTH projects and work experience.
 *
 * Layout follows docs/card_template.png:
 *
 *   ┌─────────────────────────┐
 *   │        [ image ]        │
 *   │                         │
 *   │ Title | links     date  │
 *   │ subtitle                │
 *   │ description             │
 *   └─────────────────────────┘
 *
 * The same five slots carry different meanings per context, which is what
 * makes one type enough:
 *
 *              project                    experience
 *   title      project name               company name
 *   subtitle   technology stack           job title
 *   date       "08/2026"                  "09/2025 - 04/2026"
 *   links      repo, demo, store          usually none
 *   image      project logo               company logo
 */
export type Card = {
  /**
   * Stable identifier. Doubles as the URL segment for cards that get their
   * own route, e.g. id "x-tuner" serves /projects/x-tuner.
   */
  id: string
  title: string
  /** The italic line under the title: tech stack, or job title. */
  subtitle: string
  /** One to three sentences. The main body text of the card. */
  description: string
  /** Preformatted for display, e.g. "08/2026" or "09/2025 - Present". */
  date: string
  /** Logo or thumbnail. Omitted until real artwork exists. */
  image?: {
    src: string
    alt: string
  }
  /** Icon links shown beside the title. Omitted when there are none. */
  links?: CardLink[]

  /*
   * Detail-view only. Cards rendered in a list ignore these; a full project
   * detail page uses them. Experience cards normally leave them out.
   */

  /** The problem or motivation behind the project. */
  problem?: string
  /** What Hani specifically designed or built. */
  contributions?: string[]
  /** Concrete technical or measurable results. */
  outcomes?: string[]
}
