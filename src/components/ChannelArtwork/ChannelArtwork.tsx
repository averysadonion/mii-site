/**
 * ChannelArtwork — renders the icon for one channel.
 *
 * ============================================================================
 * GUIDE: Batch 2a. This file is a stub. Everything below is instructions.
 * ============================================================================
 *
 * GOAL
 *   Take a `channel.artwork` string and render the matching icon.
 *
 * PROPS you'll want
 *   artwork: string   — the key from channels.ts
 *   size?: number     — so the dock can reuse this at a smaller size if useful
 *
 * STEP 1 — build the lookup
 *   Import the icons you need from 'lucide-react' and map each artwork key to a
 *   component. Keys currently used in channels.ts:
 *
 */

import {
  User,
  CodeXml,
  Briefcase,
  FileText,
  Images,
  Gamepad2,
  Mail,
  House,
  BuildingComplex,
  CirclePlus,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { ReactElement } from 'react'

/**
 *     identity  about  projects  experience  resume  github
 *     linkedin  media  interests digital-onion  contact  coming-soon
 *
 *   Verified Lucide component names that map cleanly:
 *     User  CodeXml  Briefcase  FileText  Images  Gamepad2  Mail  House
 *
 *   Type the object so a typo is caught at compile time. `LucideIcon` is
 *   exported from 'lucide-react' and is the right type for the values.
 *
 *
 *
 *
 */
//TODO: set colors and sizes
/*
 * GUIDE (Batch 1a): `github` and `linkedin` are missing from this map, so those
 * two tiles currently render with no icon. Lucide v1 dropped brand marks, and
 * these are handled as ASSET FILES rather than components.
 *
 * They can't live in this map — its values are LucideIcon components, and a
 * masked <span> is not one. Handle them as a separate branch in getIcon: check
 * for the brand keys first, fall through to this map otherwise.
 *
 * Both need to recolour (dark on a white card, white on their own solid tile),
 * so mask the SVG and fill it with currentColor rather than shipping two files.
 * See the LINK ICONS section in Card.module.css for the exact CSS.
 */
const ICONS: Record<string, LucideIcon> = {
  identity: User, //TODO: create mii image for this tile
  about: House,
  projects: CodeXml,
  experience: Briefcase,
  resume: FileText,
  media: Images,
  interests: Gamepad2,
  'digital-onion': BuildingComplex,
  contact: Mail,
  'coming-soon': CirclePlus,
}

// return rendered icon
export function getIcon(artwork: string): ReactElement | null {
  const Icon = ICONS[artwork]
  return Icon ? <Icon /> : null
}

/**
 *
 *
 *
 *
 * STEP 2 — render it
 *   THE GOTCHA: JSX decides "HTML tag" vs "component" by CAPITALISATION.
 *   A component pulled out of an object must go into a capitalised variable
 *   first, or React emits a literal <icon> element and renders nothing:
 *
 *     const Icon = ICONS[artwork]     // capital I — required
 *     return Icon ? <Icon /> : null   // <icon /> would silently be wrong
 *
 *   Return null for unknown keys rather than throwing, so a typo in
 *   channels.ts degrades to "no icon" instead of a blank page.
 *
 * STEP 3 — accessibility
 *   The icon is DECORATIVE. The tile already has a visible title and an
 *   aria-label, so give the icon aria-hidden="true". Labelling it would make a
 *   screen reader announce the channel twice.
 *
 * STEP 4 — colour
 *   Do NOT pass a colour prop. Lucide renders stroke="currentColor", so
 *   whatever `color` the tile sets in CSS colours the icon automatically.
 *   That's the whole mechanism — see ChannelTile.module.css.
 *
 * STILL TO SOURCE
 *   GitHub and LinkedIn marks are NOT in Lucide (v1 dropped brand icons).
 *   Two legitimate sources:
 *     - the `simple-icons` npm package (the icon paths are CC0)
 *     - each company's own brand page
 *   Using a company's mark to link to a profile on that company's service is
 *   ordinary nominative use, so this is fine.
 *
 *   TODO: `digital-onion` has no sensible Lucide equivalent. Use a neutral
 *   placeholder and leave this TODO rather than inventing a logo.
 */
