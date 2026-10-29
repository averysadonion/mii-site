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
  bio: ['Hi, I\'m Hani! \n Here\'s a bit about me:',
    'I\'m a 4th year CS student at Western University with an affinity for infrastructure, AI, and backend systems',
    'Previously worked as a SWE intern at RBC, where I developed and maintained production SRE tooling for core banking apps, integrating AI agents with a Spark-based data pipeline, improving our Elasticsearch observability infrastructure, and building automation workflows for monitoring and remediation across 800+ applications',
    'Additionally have a diverse range of technical and entrepreneurial experiences, ranging from scaling an ecommerce business to 1M+ in sales, to previous internships at robotics and data management startups, experiences that have strengthened my technical ownership and ability to build in fast-paced environments'],

  /*
   * Mii-style avatar clip, shown to the right of the bio. To add it:
   *
   *   1. Export as MP4 (H.264), ~400px wide, a few seconds long, under ~2MB.
   *      Not GIF — a GIF is typically several times larger for the same clip.
   *   2. Save to src/assets/avatar/ and import it at the top of this file:
   *        import avatarClip from '../assets/avatar/mii.mp4'
   *   3. Uncomment:
   */
  // avatarVideo: avatarClip,
}
