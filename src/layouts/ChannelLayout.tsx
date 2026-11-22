import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { playSound } from '../audio/soundEffects'
import roundButton from '../styles/roundButton.module.css'
import styles from './ChannelLayout.module.css'

type ChannelLayoutProps = {
  /** Channel heading, e.g. "About Me". */
  title: string
  /** The channel's own content. */
  children: ReactNode
}

/**
 * The panel an internal channel opens into. Every channel view wraps itself in
 * this so headings, back navigation, and content width stay consistent.
 *
 * `children` is React's name for "whatever was nested inside this component" —
 * <ChannelLayout>…this part…</ChannelLayout>.
 *
 * Back is a <Link to="/"> rather than browser history, so it behaves correctly
 * even when someone opens a channel URL directly and has no history to go back
 * to. Day 4 adds Escape-to-close and focus restoration.
 */
export function ChannelLayout({ title, children }: ChannelLayoutProps) {
  return (
    <section className={styles.panel} aria-label={title}>
      <header className={styles.header}>
        {/* The dock buttons' glossy look, stretched into a pill to fit the word. */}
        <Link
          to="/"
          viewTransition
          className={`${roundButton.roundButton} ${styles.back}`}
          onClick={() => playSound('channelBack')}
        >
          Back
        </Link>
        <h2 className={styles.title}>{title}</h2>
      </header>
      <div className={styles.content}>{children}</div>
    </section>
  )
}
