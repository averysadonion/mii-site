import type { Photo } from './types'

/**
 * Photos for the Media channel, loaded at runtime from a JSON manifest in
 * Vercel Blob, so adding a photo is an upload rather than a code change.
 *
 * The manifest is an array, in display order:
 *
 *   [
 *     {
 *       "file": "hackwestern-2025.webp",
 *       "alt": "What the photo shows, for someone who can't see it",
 *       "caption": "The visible line underneath: event, place or date"
 *     }
 *   ]
 *
 * `file` is resolved relative to the manifest's own URL, so the images sit in
 * the same Blob folder and only the manifest's URL is configured, in
 * VITE_PHOTOS_MANIFEST_URL. `caption` is optional; see the Photo type for why
 * `alt` isn't.
 *
 * Unset variable → no photos, and the Media channel shows its "coming soon"
 * state.
 */

type ManifestEntry = {
  file: string
  alt: string
  caption?: string
}

/*
 * JSON arrives untyped: TypeScript can't check a file on someone else's
 * server. This checks each entry at runtime, so a typo in the manifest drops
 * that one photo instead of breaking the channel.
 */
function isManifestEntry(value: unknown): value is ManifestEntry {
  if (typeof value !== 'object' || value === null) return false
  const entry = value as Record<string, unknown>
  return (
    typeof entry.file === 'string' &&
    typeof entry.alt === 'string' &&
    (entry.caption === undefined || typeof entry.caption === 'string')
  )
}

async function loadPhotos(manifestUrl: string): Promise<Photo[]> {
  // Resolve against the page first, so a relative manifest URL works too
  // (e.g. /local/photos/upload/photos.json in local development).
  const manifest = new URL(manifestUrl, window.location.href)

  const response = await fetch(manifest)
  if (!response.ok) throw new Error(`Photo manifest returned HTTP ${response.status}`)

  const entries: unknown = await response.json()
  if (!Array.isArray(entries)) throw new Error('Photo manifest is not a JSON array')

  return entries.flatMap((entry, index): Photo[] => {
    if (!isManifestEntry(entry)) {
      console.warn(`Photo manifest: skipping malformed entry ${index}`, entry)
      return []
    }
    if (!entry.alt.trim()) {
      console.warn(`Photo manifest: "${entry.file}" has no alt text`)
    }
    return [
      {
        // "hackwestern-2025.webp" → "hackwestern-2025"; also the React key.
        id: entry.file.replace(/\.[^.]+$/, ''),
        src: new URL(entry.file, manifest).href,
        alt: entry.alt,
        // An empty string means no caption; PhotoCard skips it when undefined.
        caption: entry.caption || undefined,
      },
    ]
  })
}

/*
 * One shared download for the whole app.
 *
 * Both the Media tile's thumbnail (on the menu) and the Media channel need
 * the photos. Keeping the promise here means the manifest is fetched once,
 * by whichever asks first, and opening the channel reuses the result.
 */
let photosPromise: Promise<Photo[]> | undefined

/** The photos once they've loaded, so a later mount can render them at once. */
export let loadedPhotos: Photo[] | undefined

export function getPhotos(): Promise<Photo[]> {
  const manifestUrl = import.meta.env.VITE_PHOTOS_MANIFEST_URL
  if (!manifestUrl) return Promise.resolve([])

  photosPromise ??= loadPhotos(manifestUrl).then(
    (photos) => {
      loadedPhotos = photos
      return photos
    },
    (error: unknown) => {
      // Forget the failure, so the next mount tries again instead of
      // reusing a rejected promise forever.
      photosPromise = undefined
      throw error
    },
  )
  return photosPromise
}
