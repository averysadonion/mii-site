import { Link } from 'react-router'
import { playSound } from '../../audio/soundEffects'
import roundButton from '../../styles/roundButton.module.css'
import styles from './BackButton.module.css'

/**
 * Returns from a channel to the menu: a wide, pale pill with a swoop of shine,
 * like the Wii's own "Wii Menu" button.
 *
 * A <Link to="/"> rather than browser history, so it behaves correctly even
 * when someone opens a channel URL directly and has no history to go back to.
 */
export function BackButton() {
  return (
    <Link
      to="/"
      viewTransition
      className={`${roundButton.roundButton} ${styles.back}`}
      onClick={() => playSound('channelBack')}
    >
      {/*
       * The shine, traced from the Wii's button: a band across the top that
       * stops short on the right with a round end, and on the left wraps down
       * around the curve to a point. It stretches to fill the space inside
       * the outline, so it follows the edge closely at any size.
       */}
      <svg
        className={styles.shine}
        viewBox="0 0 336 104"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M50 2H289.5A18.5 18.5 0 0 1 289.5 39H46C30 39 18 50 14.5 66C7 62 3 56 3 48C3 23 24 2 50 2Z" />
      </svg>
      Back
    </Link>
  )
}
