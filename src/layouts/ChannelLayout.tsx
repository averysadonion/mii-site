import type { ReactNode } from 'react'
import { BackButton } from '../components/BackButton/BackButton'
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
 * Day 4 adds Escape-to-close and focus restoration.
 */
export function ChannelLayout({ title, children }: ChannelLayoutProps) {
  return (
    <section className={styles.panel} aria-label={title}>
      <header className={styles.header}>
        <BackButton />
        <h2 className={styles.title}>{title}</h2>
      </header>
      <div className={styles.content}>{children}</div>
    </section>
  )
}
