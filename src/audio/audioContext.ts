/*
 * The site's one AudioContext, which all music and interface sounds should
 * play through.
 *
 * Browsers keep audio locked until the visitor clicks, taps or presses a key.
 * Unlocking this one shared context during that gesture unlocks every sound
 * played through it afterwards, including delayed ones. A separate `new
 * Audio()` per sound would not get that guarantee in Safari.
 */
let context: AudioContext | undefined

/** Must be called directly inside a click or key handler, before any await. */
export function enableAudio() {
  context ??= new AudioContext()
  context.resume().catch((error: unknown) => console.warn('Could not enable audio', error))
}

/** The shared context, or undefined until the visitor has enabled audio. */
export function getAudioContext() {
  return context
}
