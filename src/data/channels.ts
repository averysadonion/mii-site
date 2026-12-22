import type { Channel } from './types'

/**
 * Every cell of the Wii menu grid, in display order.
 *
 * Array order IS grid order: index 0 is the top-left tile and index 11 is the
 * bottom-right one. Reordering the grid means reordering this array — no
 * layout code changes.
 *
 *   identity  | about     | projects     | experience
 *   resume    | github    | linkedin     | media (greyed)
 *   interests | friends   | coming       | coming
 *   (greyed)  |           | soon         | soon
 *
 * Keep this at 12 entries so the desktop 4 x 3 grid stays complete. Empty
 * slots are `placeholder` cells, which is also what the real Wii menu shows.
 *
 * GREYING OUT A TILE: remove its `path` (or `href`). ChannelTile renders any
 * channel without a destination as a dashed, non-interactive "Coming soon"
 * cell. Put the path back to re-enable it — its route still exists.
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
    title: 'About Mii',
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
    /*
     * The PDF lives in Vercel Blob storage, not in this repo. Its public URL
     * comes from the VITE_RESUME_URL environment variable — set it in
     * .env.local for local development and in the Vercel project settings for
     * production. Vite bakes it in at BUILD time, so changing it on Vercel
     * needs a redeploy.
     *
     * If the variable is unset, href is undefined and the tile greys itself
     * out rather than becoming a broken link.
     */
    href: import.meta.env.VITE_RESUME_URL,
    artwork: 'resume',
    // Tinted, like Media, so the white page stands out from the tile.
    surface: 'tint',
    ariaLabel: 'Resume, opens the PDF in a new tab',
  },
  {
    id: 'github',
    title: 'GitHub',
    kind: 'external',
    artwork: 'github',
    href: 'https://github.com/averysadonion',
    // The mark's own fill in assets/logos/github-black.svg.
    accent: '#1b1f23',
    surface: 'solid',
    ariaLabel: 'GitHub profile, opens in a new tab',
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    kind: 'external',
    artwork: 'linkedin',
    href: 'https://www.linkedin.com/in/hanigherwi/',
    // The square's fill in assets/logos/linkedin.svg.
    accent: '#007ebb',
    surface: 'solid',
    ariaLabel: 'LinkedIn profile, opens in a new tab',
  },
  {
    // Greyed out for the MVP: no `path` until media.ts has photos.
    id: 'media',
    title: 'Media / Photos',
    kind: 'internal',
    path: '/media',
    artwork: 'media',
    surface: 'tint',
    ariaLabel: 'Media and photos channel',
  },

  // Row 3
  {
    // Greyed out for the MVP: no `path` until InterestsView has real content.
    id: 'interests',
    title: 'Interests',
    kind: 'internal',
    artwork: 'interests',
    accent: 'var(--icon-slate)',
    ariaLabel: 'Interests channel',
  },
  {
    id: 'friends',
    title: 'Friends',
    kind: 'internal',
    path: '/friends',
    artwork: 'friends',
    // Solid for the white title; the thumbnail covers the colour itself.
    accent: '#3d3836',
    surface: 'solid',
    ariaLabel: 'Friends channel',
  },
  {
    id: 'coming-soon-1',
    title: 'More coming soon',
    kind: 'placeholder',
    artwork: 'coming-soon',
    ariaLabel: 'Empty channel slot, more coming soon',
  },
  {
    id: 'coming-soon-2',
    title: 'More coming soon',
    kind: 'placeholder',
    artwork: 'coming-soon',
    ariaLabel: 'Empty channel slot, more coming soon',
  },
]
