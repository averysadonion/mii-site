import avatarImg from '../assets/media/about-me.png'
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
    'Previously worked as a SWE intern at RBC, where I developed and maintained production SRE tooling for core banking apps, integrating AI agents with a Spark-based data pipeline, improving our Elasticsearch observability infrastructure, and building automation workflows for monitoring and remediation across 800+ applications.',
    'Additionally have a diverse range of technical and entrepreneurial experiences, ranging from scaling an ecommerce business to 1M+ in sales, to previous internships at robotics and data management startups, experiences that have strengthened my technical ownership and ability to build in fast-paced environments.',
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
