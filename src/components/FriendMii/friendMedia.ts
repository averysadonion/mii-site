/*
 * Finds each friend's pictures by their id, so friends.ts doesn't have to
 * import two files per person.
 *
 * import.meta.glob is Vite's "import every file matching this pattern". With
 * '?url' it gives each file's address without downloading anything.
 */
const files = import.meta.glob<string>('../../assets/friends/*.{webp,avif}', {
  eager: true,
  query: '?url',
  import: 'default',
})

/** The still picture, or undefined if convert-mii.py hasn't been run for them. */
export function getStillUrl(id: string): string | undefined {
  return files[`../../assets/friends/${id}.webp`]
}

/** The hover animation, or undefined, in which case the still just stays put. */
export function getAnimationUrl(id: string): string | undefined {
  return files[`../../assets/friends/${id}.avif`]
}
