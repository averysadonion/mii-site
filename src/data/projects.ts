import type { Card } from './types'
import XTunerLogo from '../assets/logos/tuner.webp'
import GithubIcon from '../assets/logos/github-black.svg'
//import ChromeIcon from '../assets/logos/chrome.svg'
import ResyLogo from '../assets/logos/resy.webp'
import MediumIcon from '../assets/logos/medium-icon.svg'
import BotIcon from '../assets/logos/bot.svg'
import DevpostIcon from '../assets/logos/devpost.webp'
import SpaceTimedojoLogo from '../assets/logos/spacetimedojo.webp'
import HoloChessImg from '../assets/media/holochess.webp'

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
    id: 'spacetimedojo',
    title: 'SpacetimeDojo',
    image: {
      src: SpaceTimedojoLogo,
      alt: 'SpacetimeDojo Logo',
    },
    subtitle: 'OpenCV, PyTorch, MediaPipe, Python, Apple Core Motion SDK, TypeScript, next.js, three.js',
    description:
      'Built an adaptive boxing training system using computer vision and AirPods as motion controllers. Trained a CNN on the collected motion data to recognize and respond to user movements in real time. Please watch our demo video it\'s pretty cool.',
    date: '2026',
    links: [
      { label: 'Github', href: 'https://github.com/anthskti/claude-tyson', icon: GithubIcon },
      { label: 'Devpost', href: 'https://devpost.com/software/claude-tyson', icon: DevpostIcon }
    ],
  },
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
      /* { label: 'Github', href: 'https://github.com/averysadonion/x-tuner', icon: GithubIcon },
      {
        label: 'Chrome Store Download',
        href: 'https://chromewebstore.google.com/',
        icon: ChromeIcon,
      }, */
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
    image: {
      src: HoloChessImg,
      alt: 'HoloChess board',
    },
    subtitle: 'Python, OpenCV, Raspberry Pi, Arduino, GraphQL, PostgreSQL',
    description:
      'Robotic chessboard using computer vision and embedded control, built at UofTHacks.',
    date: '2024',
  },
]

/** Look up one project by its id. Returns undefined if there is no match. */
export function findProjectById(id: string): Card | undefined {
  return projects.find((project) => project.id === id)
}
