import { useEffect, useState } from 'react'

/** Animations already downloaded (or on their way), by URL. */
const downloads = new Map<string, Promise<Blob>>()

function download(url: string, priority: RequestPriority = 'auto'): Promise<Blob> {
  let blob = downloads.get(url)
  if (!blob) {
    blob = fetch(url, { priority }).then((response) => {
      if (!response.ok) throw new Error(`${response.status} for ${url}`)
      return response.blob()
    })
    // Forget failures, so the next hover tries again.
    blob.catch(() => downloads.delete(url))
    downloads.set(url, blob)
  }
  return blob
}

/**
 * Fetches animations before anyone hovers, so the first hover is as quick as
 * the rest. Returns a function that stops it.
 *
 * One at a time and at low priority, so the still pictures come first and a
 * Mii that's hovered in the meantime can jump the queue.
 *
 * Skipped where it would be wasted: under reduced motion, where they never
 * play, and on touch screens, which are often on mobile data and where most
 * Miis never get tapped. There, each one downloads when it's first needed.
 */
export function preloadAnimations(urls: string[]): () => void {
  const wanted = window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)')
  let stopped = !wanted.matches

  async function run() {
    for (const url of urls) {
      if (stopped) return
      // A failure here doesn't matter: hovering that Mii will try again.
      await download(url, 'low').catch(() => {})
    }
  }
  void run()

  return () => {
    stopped = true
  }
}

/** How long the picture stays after hovering ends, so it can fade out. */
const FADE_OUT_MS = 300

/**
 * The address to show while a Mii is animating, or undefined while it isn't.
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
