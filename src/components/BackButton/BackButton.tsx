import { Link } from 'react-router'
import { playSound } from '../../audio/soundEffects'
import roundButton from '../../styles/roundButton.module.css'
import styles from './BackButton.module.css'

/**
 * Returns from a channel to the menu: the dock buttons' glossy look, stretched
 * into a pill to fit the word.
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
      Back
    </Link>
  )
}
