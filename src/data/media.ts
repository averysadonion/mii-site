import type { Photo } from './types'

/**
 * Photos shown in the Media channel, in display order.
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

// Import all photos from assets/photos
const photos: Photo[] = []
const photosImport: Record<string, string> = import.meta.glob('../assets/photos/*.*', {
  eager: true,
  import: 'default',
})
for (const path in photosImport) {
  photos.push({
    id: path.split('/').pop()?.split('.')[0] || path,
    src: photosImport[path],
    alt: '',
    caption: '',
  })
}

export { photos }
