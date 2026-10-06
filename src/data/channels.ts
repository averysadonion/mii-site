import type { Channel } from './types'

/**
 * Every cell of the Wii menu grid, in display order.
 *
 * Array order IS grid order: index 0 is the top-left tile and index 11 is the
 * bottom-right one. Reordering the grid means reordering this array — no
 * layout code changes.
 *
 * Layout follows Wii_Mockup.png (4 columns x 3 rows):
 *
 *   identity | about    | projects      | experience
 *   resume   | github   | linkedin      | media
 *   interests| onion    | contact       | coming soon
 */
export const channels: Channel[] = [
  // Row 1
  {
    id: 'identity',
    title: 'Hani Algherwi',
    kind: 'identity',
    artwork: 'identity',
    ariaLabel: 'Hani Algherwi, Software Engineer, SRE and Builder',
  },
  {
    id: 'about',
    title: 'About Me',
    kind: 'internal',
    path: '/about',
    artwork: 'about',
    ariaLabel: 'About Me channel',
  },
  {
    id: 'projects',
    title: 'Projects',
    kind: 'internal',
    path: '/projects',
    artwork: 'projects',
    ariaLabel: 'Projects channel',
  },
  {
    id: 'experience',
    title: 'Experience',
    kind: 'internal',
    path: '/experience',
    artwork: 'experience',
    accent: 'var(--icon-slate)',
    ariaLabel: 'Experience channel',
  },

  // Row 2
  {
    id: 'resume',
    title: 'Resume',
    kind: 'download',
    // TODO: add the real resume file at public/resume.pdf before launch.
    href: '/resume.pdf',
    artwork: 'resume',
    ariaLabel: 'Resume, opens the PDF in a new tab',
  },
  {
    id: 'github',
    title: 'GitHub',
    kind: 'external',
    artwork: 'github',
    href: 'https://github.com/averysadonion',
    accent: '#24292f',
    surface: 'solid',
    ariaLabel: 'GitHub profile, opens in a new tab',
  },
  {
    id: 'linkedin',
    // TODO: add LinkedIn profile URL. Intentionally omitted rather than guessed.
    title: 'LinkedIn',
    kind: 'external',
    artwork: 'linkedin',
    href: 'https://www.linkedin.com/in/hanigherwi/',
    accent: '#0a66c2',
    surface: 'solid',
    ariaLabel: 'LinkedIn profile, opens in a new tab',
  },
  {
    id: 'media',
    title: 'Media / Photos',
    kind: 'internal',
    path: '/media',
    artwork: 'media',
    ariaLabel: 'Media and photos channel',
  },

  // Row 3
  {
    id: 'interests',
    title: 'Interests',
    kind: 'internal',
    path: '/interests',
    artwork: 'interests',
    accent: 'var(--icon-slate)',
    ariaLabel: 'Interests channel',
  },
  {
    id: 'digital-onion',
    title: 'Digital Onion',
    kind: 'internal',
    path: '/digital-onion',
    artwork: 'digital-onion',
    ariaLabel: 'Digital Onion entrepreneurship case study channel',
  },
  {
    id: 'contact',
    title: 'Contact',
    kind: 'internal',
    path: '/contact',
    artwork: 'contact',
    ariaLabel: 'Contact channel',
  },
  {
    id: 'coming-soon',
    title: 'More coming soon',
    kind: 'placeholder',
    artwork: 'coming-soon',
    ariaLabel: 'Empty channel slot, more coming soon',
  },
]
