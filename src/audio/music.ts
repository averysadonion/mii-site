import trackUrl from '../assets/audio/bg-music.mp3'
import startupUrl from '../assets/audio/startup.mp3'
import { getAudioContext } from './audioContext'
import { loadAudio } from './loadAudio'

/*
 * The background music, and the startup jingle that plays once over the top as
 * it begins.
 *
 * It lives in this module, outside React, which is what keeps it playing
 * across routes: changing route swaps components, but nothing here is ever
 * unmounted. Only a full page load stops it, so links within the site must be
 * React Router <Link>s rather than plain <a href>s.
 *
 * Web Audio rather than <audio loop>, which leaves a gap at each repeat of an
 * MP3. A decoded buffer loops exactly, sample to sample.
 *
 * To swap either file, change its import above.
 */

/** 0 is silent, 1 is the file's own volume. */
const VOLUME = 0.5
const STARTUP_VOLUME = 0.5

let started = false

/** Downloads and decodes both files ahead of time, so they can start instantly. */
export function preloadMusic() {
  // A failure here isn't final: playing tries again, and reports it.
  loadAudio(trackUrl).catch(() => {})
  loadAudio(startupUrl).catch(() => {})
}

/*
 * Unlike playSound, this waits for the file, and doesn't mind if the context
 * is still waking up: with reduced motion the startup screen can finish before
 * it has, and anything started early just plays once it's awake.
 */
async function play(context: AudioContext, url: string, volume: number, loop: boolean) {
  const buffer = await loadAudio(url)
  const source = context.createBufferSource()
  source.buffer = buffer
  source.loop = loop

  const gain = context.createGain()
  gain.gain.value = volume

  source.connect(gain).connect(context.destination)
  source.start()
}

/**
 * Plays the startup jingle, once. Separate from playMusic so that if either
 * file fails, the other still plays.
 */
export async function playStartupJingle() {
  const context = getAudioContext()
  if (!context) return

  try {
    await play(context, startupUrl, STARTUP_VOLUME, false)
  } catch (error) {
    console.error('Could not play startup jingle', error)
  }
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
    await play(context, trackUrl, VOLUME, true)
  } catch (error) {
    started = false
    console.error('Could not play music', error)
  }
}
