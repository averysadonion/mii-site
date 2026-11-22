import trackUrl from '../assets/audio/bg-music.mp3'
import { getAudioContext } from './audioContext'

/*
 * The background music.
 *
 * It lives in this module, outside React, which is what keeps it playing
 * across routes: changing route swaps components, but nothing here is ever
 * unmounted. Only a full page load stops it, so links within the site must be
 * React Router <Link>s rather than plain <a href>s.
 *
 * Web Audio rather than <audio loop>, which leaves a gap at each repeat of an
 * MP3. A decoded buffer loops exactly, sample to sample.
 *
 * To swap the track, change the import above.
 */

/** 0 is silent, 1 is the file's own volume. */
const VOLUME = 0.5

let track: Promise<AudioBuffer> | undefined
let started = false

async function fetchTrack(): Promise<AudioBuffer> {
  const response = await fetch(trackUrl)
  if (!response.ok) throw new Error(`Music returned HTTP ${response.status}`)
  /*
   * An OfflineAudioContext can decode before the visitor's click, because it
   * has no speakers to unlock. The buffer it returns plays in any context.
   */
  const decoder = new OfflineAudioContext(2, 1, 48000)
  return decoder.decodeAudioData(await response.arrayBuffer())
}

function loadTrack(): Promise<AudioBuffer> {
  track ??= fetchTrack().catch((error: unknown) => {
    // Forget the failure, so the next call tries again.
    track = undefined
    throw error
  })
  return track
}

/** Downloads and decodes the track ahead of time, so it can start instantly. */
export function preloadMusic() {
  // A failure here isn't final: playMusic tries again, and reports it.
  loadTrack().catch(() => {})
}

/**
 * Starts the loop. Does nothing if the visitor hasn't enabled audio, or if
 * it's already playing, so it's safe to call more than once.
 */
export async function playMusic() {
  const context = getAudioContext()
  if (!context || started) return
  // Set before the await, so a second call can't start a second copy.
  started = true

  try {
    const source = context.createBufferSource()
    source.buffer = await loadTrack()
    source.loop = true

    const volume = context.createGain()
    volume.gain.value = VOLUME

    source.connect(volume).connect(context.destination)
    source.start()
  } catch (error) {
    started = false
    console.error('Could not play music', error)
  }
}
