import { useEffect, useState } from 'react'

/** Animations already downloaded (or on their way), by URL. */
const downloads = new Map<string, Promise<Blob>>()

function download(url: string): Promise<Blob> {
  let blob = downloads.get(url)
  if (!blob) {
    blob = fetch(url).then((response) => {
      if (!response.ok) throw new Error(`${response.status} for ${url}`)
      return response.blob()
    })
    // Forget failures, so the next hover tries again.
    blob.catch(() => downloads.delete(url))
    downloads.set(url, blob)
  }
  return blob
}

/** How long the picture stays after hovering ends, so it can fade out. */
const FADE_OUT_MS = 300

/**
 * The address to show while a Mii is animating, or undefined while it isn't.
 *
 * Nothing downloads until the first hover, so a plaza full of Miis costs only
 * their small still pictures to open.
 *
 * Each hover gets a new address for the same downloaded file. Browsers keep
 * one shared clock per image address, so reusing it would drop you into the
 * middle of the wave; a new one always starts from the first frame, which is
 * the still picture's exact pose.
 *
 * Under reduced motion it never animates.
 */
export function useMiiAnimation(url: string | undefined, active: boolean): string | undefined {
  const [playing, setPlaying] = useState<string>()

  useEffect(() => {
    if (!active || !url) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let cancelled = false
    let address: string | undefined

    download(url).then(
      (blob) => {
        if (cancelled) return
        address = URL.createObjectURL(blob)
        setPlaying(address)
      },
      (error: unknown) => console.error('Could not load a Mii animation', error),
    )

    return () => {
      cancelled = true
      if (!address) return
      const finished = address
      setTimeout(() => {
        // Unless another hover has already replaced it.
        setPlaying((current) => (current === finished ? undefined : current))
        URL.revokeObjectURL(finished)
      }, FADE_OUT_MS)
    }
  }, [url, active])

  return playing
}
