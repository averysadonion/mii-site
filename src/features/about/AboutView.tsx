import { about } from '../../data/about'
import { ChannelLayout } from '../../layouts/ChannelLayout'
import styles from './AboutView.module.css'

/**
 * About channel: bio on the left, looping Mii-style avatar on the right.
 * Stacks vertically on narrow screens.
 */
export function AboutView() {
  return (
    <ChannelLayout title="About Me">
      <div className={styles.about}>
        <div className={styles.bio}>
          {about.bio.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        {/*
         * Only rendered once about.ts has a clip, so the page works without it.
         *
         * autoPlay only works when the video is also `muted` — browsers block
         * autoplaying sound. `playsInline` stops iPhones from forcing it
         * fullscreen. It is decorative (the bio says who you are), so it is
         * hidden from screen readers.
         */}
        {about.avatarVideo ? (
          <video
            className={styles.avatar}
            src={about.avatarVideo}
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
          />
        ) : null}
      </div>
    </ChannelLayout>
  )
}
