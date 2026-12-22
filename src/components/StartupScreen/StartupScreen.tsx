import { Info } from 'lucide-react'
import { useId, useLayoutEffect, useRef, useState, type AnimationEvent } from 'react'
import { enableAudio } from '../../audio/audioContext'
import { playMusic, playStartupJingle, preloadMusic, unlockMusic } from '../../audio/music'
import { preloadSounds } from '../../audio/soundEffects'
import styles from './StartupScreen.module.css'

type Phase = 'waiting' | 'leaving' | 'done'

/**
 * The black screen the site starts on. Its click is what lets the site play
 * audio. Afterwards the words fade out, the home page fades in from black, and
 * then the startup jingle and the music start together.
 *
 * Shown on every full load of "/", because a reload locks audio again. Links
 * straight to a channel (e.g. /projects) skip it, and so does navigating back
 * to the menu within the site, because this component only mounts once.
 *
 * It's a <dialog> opened with showModal(), which provides for free:
 *   - a place above everything else on the page, with no z-index needed
 *   - a menu behind it that can't be clicked, tabbed to or read out
 *   - focus on the button, so Enter works straight away
 */
export function StartupScreen() {
  const [phase, setPhase] = useState<Phase>(() =>
    window.location.pathname === '/' ? 'waiting' : 'done',
  )
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const hintId = useId()

  // useLayoutEffect runs before the browser paints, so the menu never flashes.
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    /*
     * No close() in a cleanup: StrictMode runs effects twice in development,
     * and the 'close' event from the first run would dismiss the screen.
     * Removing the element is enough to take it off the top layer.
     */
    if (dialog && !dialog.open) {
      dialog.showModal()
      // Use the time spent on this screen to get the sounds and music ready.
      preloadSounds()
      preloadMusic()
    }
    // The dialog is covering the page now, so index.html's black can go.
    document.documentElement.classList.remove('starting')
  }, [])

  if (phase === 'done') return null

  function enter() {
    setPhase('leaving')
    enableAudio()
    unlockMusic()
  }

  // The end of the transition. Both only play if enter() switched audio on.
  function finish() {
    setPhase('done')
    void playStartupJingle()
    void playMusic()
  }

  function handleAnimationEnd(event: AnimationEvent<HTMLDialogElement>) {
    // The text's animations bubble up to here too, so check it's the screen's.
    if (event.target === event.currentTarget) finish()
  }

  return (
    <dialog
      ref={dialogRef}
      className={styles.screen}
      data-phase={phase}
      aria-labelledby={titleId}
      // Escape leaves too, but without switching audio on.
      onCancel={(event) => {
        event.preventDefault()
        setPhase('leaving')
      }}
      // Some browsers close on a second Escape whatever onCancel says.
      onClose={finish}
      onAnimationEnd={handleAnimationEnd}
    >
      <div className={styles.content}>
        <h1 id={titleId} className={styles.title}>
          <Info className={styles.icon} aria-hidden="true" />
          Welcome to my portfolio
        </h1>
        <div>
          <button type="button" className={styles.prompt} aria-describedby={hintId} onClick={enter}>
            Click or press Enter to continue
          </button>
          <p id={hintId} className={styles.hint}>
            Entering enables music and interface sounds.
          </p>
        </div>
      </div>
    </dialog>
  )
}
