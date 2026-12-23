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
 * TODO: everyone linking to example.com is a stand-in, using a name from the
 * design mockup. Replace each with a real colleague, their own Mii and their
 * own website.
 */
export const friends: Friend[] = [
  //{ id: 'maya', name: 'Maya', href: 'https://example.com' },
  //{ id: 'sam', name: 'Sam', href: 'https://example.com' },
  { id: 'george', name: 'George', href: 'https://vatsis.ca' },
  //{ id: 'jordan', name: 'Jordan', href: 'https://example.com' },
  { id: 'jon', name: 'Jonathan', href: 'https://www.jonathanmckesey.com/' },
  //{ id: 'jamie', name: 'Jamie', href: 'https://example.com' },
  { id: 'anthony', name: 'Anthony', href: 'https://www.anthonypham.ca/' },
  { id: 'vedant', name: 'Vedant', href: 'https://vet.ink/' },
  { id: 'rajan', name: 'Rajan', href: 'https://chavada.vercel.app/' },
  { id: 'yejia', name: 'Yejia', href: 'https://yejia.ca/' },
  { id: 'julian', name: 'Julian', href: 'https://juliancruzet.ca/' },
  //{ id: 'priya', name: 'Priya', href: 'https://example.com' },
]
