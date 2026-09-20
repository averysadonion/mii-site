import { Link } from 'react-router'
import type { Channel } from '../../data/types'
import { IdentityHeader } from '../IdentityHeader/IdentityHeader'
import styles from './ChannelTile.module.css'

type ChannelTileProps = {
  channel: Channel
}

/** The visible face of a tile: heading plus artwork slot. */
function TileFace({ channel }: ChannelTileProps) {
  return (
    <>
      <span className={styles.title}>{channel.title}</span>
      {/* TODO: Day 2 renders real artwork keyed off channel.artwork. */}
      <span className={styles.artwork} aria-hidden="true" />
    </>
  )
}

/**
 * One cell of the channel grid.
 *
 * `channel.kind` decides which element is rendered, and the element decides the
 * behaviour. Using a real <Link> or <a> rather than a clickable <div> is what
 * gives keyboard activation, focus rings, and middle-click / open-in-new-tab
 * for free, with no key handlers of our own.
 */
export function ChannelTile({ channel }: ChannelTileProps) {
  switch (channel.kind) {
    // Branding cell. Not a link, not focusable.
    case 'identity':
      return (
        <div className={styles.tile} data-kind="identity">
          <IdentityHeader />
        </div>
      )

    // Inert "coming soon" cell. Hidden from assistive tech entirely, because
    // announcing an empty slot is noise rather than information.
    case 'placeholder':
      return (
        <div className={styles.tile} data-kind="placeholder" aria-hidden="true">
          <span className={styles.placeholderMark}>+</span>
          <span className={styles.placeholderText}>{channel.title}</span>
        </div>
      )

    // Navigates inside the app. <Link> updates the URL without a page reload.
    case 'internal':
      if (!channel.path) return <UnavailableTile channel={channel} />
      return (
        <Link to={channel.path} className={styles.tile} aria-label={channel.ariaLabel}>
          <TileFace channel={channel} />
        </Link>
      )

    // Leaves the site. rel="noreferrer" is a security measure: without it the
    // opened page can reach back through window.opener and control this tab.
    case 'external':
      if (!channel.href) return <UnavailableTile channel={channel} />
      return (
        <a
          href={channel.href}
          className={styles.tile}
          target="_blank"
          rel="noreferrer"
          aria-label={channel.ariaLabel}
          style={channel.accent ? { borderColor: channel.accent } : undefined}
        >
          <TileFace channel={channel} />
        </a>
      )

    // Opens a file. `download` hints that the browser should save it, and the
    // Resume channel also gets an explicit download action on its own view.
    case 'download':
      if (!channel.href) return <UnavailableTile channel={channel} />
      return (
        <a
          href={channel.href}
          className={styles.tile}
          target="_blank"
          rel="noreferrer"
          aria-label={channel.ariaLabel}
        >
          <TileFace channel={channel} />
        </a>
      )
  }
}

/**
 * Shown when a channel has no destination yet, e.g. the GitHub tile before its
 * URL is filled in. Deliberately not a link: a tile that goes nowhere should
 * not look or behave like one.
 */
function UnavailableTile({ channel }: ChannelTileProps) {
  return (
    <div className={styles.tile} data-kind="unavailable">
      <span className={styles.title}>{channel.title}</span>
      <span className={styles.unavailableNote}>Link coming soon</span>
    </div>
  )
}
