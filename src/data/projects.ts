import type { Card } from './types'
import XTunerLogo from '../assets/logos/tuner.png'
import GithubIcon from '../assets/logos/github-black.svg'
import ChromeIcon from '../assets/logos/chrome.svg'
import ResyLogo from '../assets/logos/resy.png'
import MediumIcon from '../assets/logos/medium-icon.svg'
import BotIcon from '../assets/logos/bot.svg'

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
    image: {
      src: XTunerLogo,
      alt: 'X Tuner Logo',
    },
    subtitle: 'TypeScript, React, Python, scikit-learn',
    description:
      'Built a Chrome extension that filters ragebait and negative X content in real time using a local inference text classifier.',
    date: '2026',
    links: [
      { label: 'Github', href: 'https://github.com/averysadonion/x-tuner', icon: GithubIcon },
      {
        label: 'Chrome Store Download',
        href: 'https://chromewebstore.google.com/',
        icon: ChromeIcon,
      },
    ],
  },
  {
    id: 'testbuddy',
    title: 'TestBuddy',
    image: {
      src: BotIcon,
      alt: 'Robot',
    },
    subtitle: 'Python, Streamlit, PyTest, OpenAI API, TypeScript, React',
    description:
      'HackWestern 11 project; automated unit testing tool utilizing AI-generated test cases, reducing manual test writing efforts and accelerating issue detection in production level code. Later refactored into a VSCode extension.',
    date: '2025',
  },
  {
    id: 'resobot',
    title: 'ResoBot',
    image: {
      src: ResyLogo,
      alt: 'Resy Logo',
    },
    subtitle: 'Python, Sockets, Reverse-engineered REST APIs',
    description:
      'Hyped Restaurant availability monitoring and booking automation built on reverse-engineered APIs. Successfully reserved 300+ tables for users.',
    date: '2023',
    links: [
      { label: 'Medium Article', href: 'https://medium.com/p/2fcd3700195b', icon: MediumIcon },
    ],
    //problem: 'TODO: what problem or motivation drove the project.',
    //contributions: ['TODO: what Hani specifically designed and built.'],
    //outcomes: ['TODO: two or three concrete technical or measurable results.'],
  },
  {
    id: 'holochess',
    title: 'HoloChess',
    subtitle: 'Python, OpenCV, Raspberry Pi, Arduino, GraphQL, PostgreSQL',
    description:
      'Robotic chessboard using computer vision and embedded control, built at UofTHacks.',
    // TODO: confirm the date of the hackathon.
    date: '2024',
    // TODO: add a photo of the board and/or an architecture diagram.
    // TODO: add repo and Devpost URLs.
    /**
    problem: 'TODO: what problem or motivation drove the project.',
    contributions: ['TODO: which parts Hani owned, e.g. vision, firmware, or backend.'],
    outcomes: ['TODO: two or three concrete technical or measurable results.'],
    */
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
