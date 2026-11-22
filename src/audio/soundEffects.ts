import type { PointerEvent } from 'react'
import channelBackUrl from '../assets/audio/channel-back.mp3'
import channelOpenUrl from '../assets/audio/channel-open.mp3'
import hoverUrl from '../assets/audio/button-hover.mp3'
import nextPrevUrl from '../assets/audio/nextprev.mp3'
import { getAudioContext } from './audioContext'
import { getLoadedAudio, loadAudio } from './loadAudio'

/*
 * The interface sounds. Components call playSound('channelOpen') and so on, or
 * pass playHoverSound to onPointerEnter.
 *
 * Nothing plays unless the visitor switched audio on at the startup screen.
 */

/** Each sound's file, and its volume from 0 (silent) to 1 (the file's own). */
const SOUNDS = {
  hover: { url: hoverUrl, volume: 0.2 },
  channelOpen: { url: channelOpenUrl, volume: 0.2 },
  channelBack: { url: channelBackUrl, volume: 0.2 },
  nextPrev: { url: nextPrevUrl, volume: 0.2 },
}

type SoundName = keyof typeof SOUNDS

/** Downloads and decodes every sound ahead of time, so each plays instantly. */
export function preloadSounds() {
  for (const { url } of Object.values(SOUNDS)) {
    loadAudio(url).catch((error: unknown) => console.error('Could not load sound', error))
  }
}

export function playSound(name: SoundName) {
  const context = getAudioContext()
  if (!context) return

  /*
   * iPhones pause the context when you switch apps. Sounds started while it's
   * paused would queue up and all play at once, so wake it and skip this one.
   */
  if (context.state !== 'running') {
    context.resume().catch((error: unknown) => console.warn('Could not resume audio', error))
    return
  }

  const { url, volume } = SOUNDS[name]
  const buffer = getLoadedAudio(url)
  // Not downloaded yet. A click sound arriving late is worse than none.
  if (!buffer) return

  // A source can only play once, so each play gets its own; they can overlap.
  const source = context.createBufferSource()
  source.buffer = buffer
  const gain = context.createGain()
  gain.gain.value = volume
  source.connect(gain).connect(context.destination)
  source.start()
}

/* Where the mouse last moved to, for playHoverSound. */
let lastMove: { x: number; y: number } | undefined

document.addEventListener(
  'pointermove',
  (event) => {
    lastMove = { x: event.clientX, y: event.clientY }
  },
  { passive: true },
)

/**
 * For onPointerEnter. Plays only when the pointer moves onto something:
 *
 *   - Not for touch, where every tap "enters" just before it clicks.
 *   - Not when something moves under a still pointer. Browsers report that as
 *     entering too, so without this check, opening a channel, going Back or
 *     scrolling the cards would each set off stray hover sounds. A real move
 *     has new coordinates, because enter fires before pointermove does.
 */
export function playHoverSound({ pointerType, clientX, clientY }: PointerEvent) {
  if (pointerType === 'touch') return
  const still = lastMove && Math.abs(clientX - lastMove.x) < 1 && Math.abs(clientY - lastMove.y) < 1
  if (!still) playSound('hover')
}
