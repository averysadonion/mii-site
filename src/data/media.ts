import type { Photo } from './types'

/**
 * Photos shown in the Media channel, in display order.
 *
 * Put image files in src/assets/photos/ and IMPORT them, the same way the
 * project logos are imported in projects.ts. Vite fingerprints imported assets
 * for cache-busting, and a typo'd path becomes a build error instead of a
 * broken image in production.
 *
 * Prefer WebP or AVIF, resized to roughly 2x the displayed card width
 * (~700px wide). A full-resolution phone photo is several MB and will tank
 * the Lighthouse performance score.
 *
 * TODO: add photos. Until this array has entries, MediaView shows an empty
 * state instead of the carousel.
 *
 * Shape of an entry:
 *
 *   import examplePhoto from '../assets/photos/example.webp'
 *
 *   {
 *     id: 'example',
 *     src: examplePhoto,
 *     alt: 'What the photo shows, described for someone who cannot see it',
 *     caption: 'The visible line underneath — event, place, or date',
 *   },
 */
export const photos: Photo[] = []
