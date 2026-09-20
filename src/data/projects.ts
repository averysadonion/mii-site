import type { Card } from './types'

/**
 * Featured project content, as Card objects.
 *
 * PLACEHOLDER FILE. Names, technology stacks and the X Tuner copy come from
 * the project reference document and docs/card_template.png. Everything marked
 * `TODO` needs Hani's own words and is filled in on Day 3. Nothing is invented.
 *
 * Find everything still outstanding with:
 *   grep -rn "TODO" src/data
 */

/**
 * Projects reachable at /projects/:id.
 * Array order is the order they appear in the Projects channel index.
 */
export const projects: Card[] = [
  {
    id: 'x-tuner',
    title: 'X Tuner',
    subtitle: 'TypeScript, React, Python, scikit-learn',
    description:
      'Built a Chrome extension that filters ragebait and negative X content in real time using a local inference text classifier.',
    date: '08/2026',
    // TODO: add the X Tuner logo to src/assets and reference it here.
    // TODO: add repo and Chrome Web Store URLs, then restore the two links
    // drawn in the card mockup:
    //   links: [
    //     { label: 'X Tuner source on GitHub', href: '…', icon: 'github' },
    //     { label: 'X Tuner on the Chrome Web Store', href: '…', icon: 'chrome' },
    //   ],
    problem: 'TODO: what problem or frustration prompted building this.',
    contributions: ['TODO: what Hani specifically designed and built.'],
    outcomes: ['TODO: two or three concrete technical or measurable results.'],
  },
  {
    id: 'holochess',
    title: 'HoloChess',
    subtitle: 'Python, OpenCV, Raspberry Pi, Arduino, GraphQL, PostgreSQL',
    description:
      'Robotic chessboard using computer vision and embedded control, built at UofTHacks.',
    // TODO: confirm the date of the hackathon.
    date: 'TODO',
    // TODO: add a photo of the board and/or an architecture diagram.
    // TODO: add repo and Devpost URLs.
    problem: 'TODO: what problem or motivation drove the project.',
    contributions: ['TODO: which parts Hani owned, e.g. vision, firmware, or backend.'],
    outcomes: ['TODO: two or three concrete technical or measurable results.'],
  },
  {
    id: 'resydestroyer',
    title: 'ResyDestroyer',
    subtitle: 'Python, Sockets, Reverse-engineered REST APIs',
    description:
      'Restaurant availability monitoring and booking automation built on reverse-engineered APIs.',
    // TODO: confirm when this was built.
    date: 'TODO',
    // TODO: add a screenshot or terminal capture if one can be shared safely.
    // TODO: add repo URL if the repo is public.
    problem: 'TODO: what problem or motivation drove the project.',
    contributions: ['TODO: what Hani specifically designed and built.'],
    outcomes: ['TODO: two or three concrete technical or measurable results.'],
  },
]

/**
 * Digital Onion is shaped like a project but lives at its own top-level route
 * (/digital-onion) rather than under /projects/:id, so it is kept out of the
 * array above and exported separately.
 */
export const digitalOnion: Card = {
  id: 'digital-onion',
  title: 'Digital Onion',
  // TODO: confirm the stack used to build and run the business systems.
  subtitle: 'TODO',
  description:
    'Entrepreneurship case study covering e-commerce scale, automation, and pricing analysis.',
  // TODO: confirm the years the business ran.
  date: 'TODO',
  // TODO: add dashboard screenshots or charts if they can be shared.
  problem: 'TODO: what the business was and what problem it solved.',
  contributions: [
    'TODO: acquisition and distribution automation.',
    'TODO: pricing analysis approach.',
    'TODO: AI-assisted transaction reconciliation.',
  ],
  outcomes: ['TODO: measurable business outcomes, e.g. volume, revenue, or hours saved.'],
}

/** Look up one project by its id. Returns undefined if there is no match. */
export function findProjectById(id: string): Card | undefined {
  return projects.find((project) => project.id === id)
}
