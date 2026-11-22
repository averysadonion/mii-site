import { playHoverSound } from '../../audio/soundEffects'
import { PhotoCard } from '../../components/PhotoCard/PhotoCard'
import { about } from '../../data/about'
import { ChannelLayout } from '../../layouts/ChannelLayout'
import styles from './AboutView.module.css'

/**
 * About channel: bio card on the left, avatar PhotoCard on the right.
 * Stacks vertically on narrow screens.
 */
export function AboutView() {
  return (
    <ChannelLayout title="About Mii">
      <div className={styles.about}>
        <article className={styles.bioCard} onPointerEnter={playHoverSound}>
          {about.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </article>

        {/* Only rendered once about.ts has an avatar, so the page works without it. */}
        {about.avatar ? (
          <div className={styles.avatar}>
            <PhotoCard photo={about.avatar} />
          </div>
        ) : null}
      </div>
    </ChannelLayout>
  )
}
