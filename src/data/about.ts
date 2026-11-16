import avatarImg from '../assets/media/about-me.webp'
import type { About } from './types'

/**
 * About channel content.
 *
 * Like projects.ts and experience.ts, this holds the words and media only —
 * AboutView decides how they look.
 */
export const about: About = {
  // TODO: write the bio before deploying — this text is visible on /about.
  // One string per paragraph; two or three short paragraphs reads best.
  bio: [
    "Hi, I'm Hani! \n Here's a bit about me:",
    "I'm a 4th year CS student at Western University with an affinity for infrastructure, AI, and backend systems",
    'Previously worked as a SWE intern at RBC, where I developed and maintained production SRE tooling for core banking apps. Also previously interned at a robotics and a data management startup.',
    'Additionally, I have a bit of an entrepreneurial background, having scaled multiple ecommerce businesses since 2020.',
    'Outside of work and school, you can find me practicing freestyle hiphop dance, skiing, and attending concerts (I\'m an underground music enthusiast).'
  ],

  // Shown to the right of the bio. Same shape as a Media channel photo, so it
  // renders with PhotoCard. The frame is portrait and crops to the centre.
  avatar: {
    id: 'avatar',
    src: avatarImg,
    alt: 'Hani as a 3D Mii-style character: curly hair, glasses and a beard, wearing a black hoodie and backpack, waving.',
    //caption: 'Me, Mii-style',
  },
}
