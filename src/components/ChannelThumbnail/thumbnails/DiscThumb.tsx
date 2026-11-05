import styles from './DiscThumb.module.css'

/**
 * Identity tile thumbnail: a silver disc under the name and tagline, in the
 * corner where a disc slot traditionally sits.
 *
 *   ┌──────────────────────────────┐
 *   │ Hani Algherwi                │
 *   │ 4th year CS @ UWO | AI + infra│
 *   │            (  ◎  )           │  the disc turns half a revolution on its
 *   │░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░│  vertical axis, pauses, turns the other
 *   └──────────────────────────────┘  half, pauses again
 *
 * The disc is drawn entirely in CSS (see the stylesheet), so there's no image
 * to load.
 */
export function DiscThumb() {
  return (
    <span className={styles.thumb}>
      <span className={styles.floor} />
      <span className={styles.disc} />
    </span>
  )
}
