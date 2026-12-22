import menuUrl from '../assets/audio/bg-music.mp3'
import plazaUrl from '../assets/audio/plaza.mp3'
import startupUrl from '../assets/audio/startup.mp3'
import { getAudioContext } from './audioContext'
import { loadAudio } from './loadAudio'

/*
 * The background music, and the startup jingle that plays once over the top as
 * it begins.
 *
 * There are two tracks: one for the menu and most channels, and one for the
 * Friends channel's plaza. Only one plays at a time: the old one fades out,
 * then the new one starts from its beginning.
 *
 * It lives in this module, outside React, which is what keeps it playing
 * across routes: changing route swaps components, but nothing here is ever
 * unmounted. Only a full page load stops it, so links within the site must be
 * React Router <Link>s rather than plain <a href>s.
 *
 * To swap a file, change its import above.
 */

/*
 * 0 is silent, 1 is the file's own volume. The plaza file is recorded twice as
 * loud as the menu's, so half the number makes them sound the same.
 */
const MENU_VOLUME = 0.5
const PLAZA_VOLUME = 0.25
const STARTUP_VOLUME = 0.5

/** How long a track takes to fade out before the next one starts. */
const FADE_OUT_SECONDS = 0.7

type Track = 'menu' | 'plaza'

type Playing = {
  track: Track
  gain: GainNode
  volume: number
  stop: () => void
}

/** Downloads and decodes both files ahead of time, so they can start instantly. */
export function preloadMusic() {
  // A failure here isn't final: playing tries again, and reports it.
  loadAudio(menuUrl).catch(() => {})
  loadAudio(startupUrl).catch(() => {})
}

function createGain(context: AudioContext, volume: number): GainNode {
  const gain = context.createGain()
  gain.gain.value = volume
  gain.connect(context.destination)
  return gain
}

/*
 * Unlike playSound, this waits for the file, and doesn't mind if the context
 * is still waking up: with reduced motion the startup screen can finish before
 * it has, and anything started early just plays once it's awake.
 */
function playBuffer(context: AudioContext, buffer: AudioBuffer, output: GainNode, loop: boolean) {
  const source = context.createBufferSource()
  source.buffer = buffer
  source.loop = loop
  source.connect(output)
  source.start()
  return source
}

/**
 * Plays the startup jingle, once. Separate from playMusic so that if either
 * file fails, the other still plays.
 */
export async function playStartupJingle() {
  const context = getAudioContext()
  if (!context) return

  try {
    const buffer = await loadAudio(startupUrl)
    playBuffer(context, buffer, createGain(context, STARTUP_VOLUME), false)
  } catch (error) {
    console.error('Could not play startup jingle', error)
  }
}

/**
 * The menu track is short, so it's decoded in full. That way it loops exactly,
 * sample to sample, where <audio loop> leaves a gap at each repeat of an MP3.
 */
async function startMenu(context: AudioContext): Promise<Playing> {
  const buffer = await loadAudio(menuUrl)
  const gain = createGain(context, MENU_VOLUME)
  const source = playBuffer(context, buffer, gain, true)
  return {
    track: 'menu',
    gain,
    volume: MENU_VOLUME,
    stop: () => {
      source.stop()
      gain.disconnect()
    },
  }
}

/*
 * The plaza track is minutes long: decoded in full it would take around 100 MB
 * of memory, and nothing would play until all of it had downloaded. An <audio>
 * element streams it instead. Its one small gap every few minutes is a fair
 * price.
 */
let plaza: { element: HTMLAudioElement; output: MediaElementAudioSourceNode } | undefined

/**
 * Gets the plaza's <audio> element ready to play later. Must be called inside
 * a click or key handler, after enableAudio().
 *
 * Safari only lets an element play outside a click if it was first loaded
 * during one. `preload = 'none'` means this downloads nothing yet.
 */
export function unlockMusic() {
  const context = getAudioContext()
  if (!context || plaza) return

  const element = new Audio()
  element.preload = 'none'
  element.loop = true
  element.src = plazaUrl
  element.load()
  // Played through the context, because iPhones ignore an element's volume.
  plaza = { element, output: context.createMediaElementSource(element) }
}

function startPlaza(context: AudioContext): Playing {
  if (!plaza) throw new Error('unlockMusic() was not called')
  const { element, output } = plaza
  const gain = createGain(context, PLAZA_VOLUME)
  output.connect(gain)

  /*
   * Not awaited: on a slow connection it settles only once enough has
   * downloaded, and leaving the plaza before then shouldn't have to wait.
   */
  element.play().catch((error: unknown) => {
    // An AbortError just means it was stopped before it got going.
    if (error instanceof DOMException && error.name === 'AbortError') return
    console.error('Could not play the plaza music', error)
  })

  return {
    track: 'plaza',
    gain,
    volume: PLAZA_VOLUME,
    stop: () => {
      element.pause()
      element.currentTime = 0
      output.disconnect()
      gain.disconnect()
    },
  }
}

/** Slides the volume from wherever it is now, so it never jumps. */
function fadeTo(context: AudioContext, { gain }: Playing, volume: number) {
  const now = context.currentTime
  gain.gain.cancelScheduledValues(now)
  gain.gain.setValueAtTime(gain.gain.value, now)
  gain.gain.linearRampToValueAtTime(volume, now + FADE_OUT_SECONDS)
  return new Promise((resolve) => setTimeout(resolve, FADE_OUT_SECONDS * 1000))
}

let wanted: Track = 'menu'
let playing: Playing | undefined
let started = false
let switching = false

/**
 * Moves from whatever is playing to whatever is wanted.
 *
 * Only one of these runs at a time, and it checks `wanted` again after every
 * wait. So however quickly someone goes in and out of the plaza, the tracks
 * never overlap and the last choice wins.
 */
async function switchTracks(context: AudioContext) {
  if (switching) return
  switching = true
  try {
    while (playing?.track !== wanted) {
      if (playing) {
        await fadeTo(context, playing, 0)
        if (playing.track === wanted) {
          // Changed their mind during the fade: bring the same track back.
          void fadeTo(context, playing, playing.volume)
        } else {
          playing.stop()
          playing = undefined
        }
      } else {
        playing = wanted === 'plaza' ? startPlaza(context) : await startMenu(context)
      }
    }
  } catch (error) {
    console.error('Could not play music', error)
  } finally {
    switching = false
  }
}

/**
 * Starts the music. Does nothing if the visitor hasn't enabled audio, and it's
 * safe to call more than once.
 */
export async function playMusic() {
  const context = getAudioContext()
  if (!context) return
  started = true
  await switchTracks(context)
}

/** Chooses the track. Before the music has started, it's just remembered. */
export function setMusicTrack(track: Track) {
  wanted = track
  const context = getAudioContext()
  if (!context || !started) return
  // Start downloading now, to use the time the other track takes to fade.
  if (track === 'plaza' && plaza) plaza.element.preload = 'auto'
  void switchTracks(context)
}
