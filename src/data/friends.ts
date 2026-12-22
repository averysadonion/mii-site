import type { Friend } from './types'

/**
 * Everyone in the Friends channel, from left to right across the plaza. They
 * space themselves out, so adding someone needs no layout changes.
 *
 * ADDING A FRIEND
 *   1. In the Mii Creator, export their Mii as an animated WebM.
 *   2. python3 scripts/convert-mii.py <the export>.webm <id>
 *   3. Add an entry here with that same id.
 *
 * TODO: everyone below is a stand-in, using the names from the design mockup.
 * Replace each with a real colleague, their own Mii and their own website.
 */
export const friends: Friend[] = [
  { id: 'maya', name: 'Maya', href: 'https://example.com' },
  { id: 'sam', name: 'Sam', href: 'https://example.com' },
  { id: 'alex', name: 'Alex', role: 'Software engineer', href: 'https://example.com' },
  { id: 'jordan', name: 'Jordan', href: 'https://example.com' },
  { id: 'noor', name: 'Noor', href: 'https://example.com' },
  { id: 'jamie', name: 'Jamie', href: 'https://example.com' },
  { id: 'leo', name: 'Leo', href: 'https://example.com' },
  { id: 'priya', name: 'Priya', href: 'https://example.com' },
]
