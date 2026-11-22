import { Link, useLocation, useViewTransitionState } from 'react-router'
import type { Channel } from '../../data/types'
import { IdentityHeader } from '../IdentityHeader/IdentityHeader'
import styles from './ChannelTile.module.css'
import { ChannelThumbnail } from '../ChannelThumbnail/ChannelThumbnail'
import type { CSSProperties } from 'react'
import { playHoverSound, playSound } from '../../audio/soundEffects'

type ChannelTileProps = {
  channel: Channel
}

/**
 * The visible face of a tile: heading plus artwork slot.
 *
 * The slot holds the channel's animated thumbnail, or its Lucide icon until
 * that channel has one — ChannelThumbnail decides which.
 */
function TileFace({ channel }: ChannelTileProps) {
  return (
    <>
      <span className={styles.title}>{channel.title}</span>
      <span className={styles.artwork}>
        <ChannelThumbnail artwork={channel.artwork} />
      </span>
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
  /*
   * ==========================================================================
   * GUIDE (Batch 2b, step 2): build the shared tile props here.
   * ==========================================================================
   *
   * Every branch below repeats className and aria-label, and now needs two more
   * things: the accent custom property and a data-surface attribute. Build that
   * object ONCE here and spread it into each branch with {...tileProps}, so the
   * branches cannot drift apart.
   *
   * What it needs to carry:
   *   className      styles.tile
   *   aria-label     channel.ariaLabel
   *   data-surface   channel.surface  (CSS targets [data-surface='solid'])
   *   style          the --tile-accent custom property
   *
   * THE TYPESCRIPT GOTCHA — React's CSSProperties deliberately has no index
   * signature (see the explanation at @types/react/index.d.ts:2571), so a
   * custom property needs a type assertion:
   *
   *   import type { CSSProperties } from 'react'
   *   style={{ '--tile-accent': channel.accent } as CSSProperties}
   *
   * Without it: "Object literal may only specify known properties."
   *
   * Guard for channels with no accent — `identity`, `coming-soon` and most
   * internal tiles have none, and should fall back to the token default rather
   * than getting `--tile-accent: undefined`.
   *
   * DO NOT change the switch itself. It already produces the correct elements,
   * focus rings, disabled states and aria-hidden. Only what goes INTO each
   * element changes.
   */

  const TileProps = {
    className: styles.tile,
    'data-surface': channel.surface,
    style: { '--tile-accent': channel.accent } as CSSProperties,
    // Heard wherever the hover ring shows, so not on empty placeholder cells.
    onPointerEnter: channel.kind === 'placeholder' ? undefined : playHoverSound,
  }

  const onMenu = useLocation().pathname === '/'

  switch (channel.kind) {
    // Branding cell. Not a link, not focusable. The name and tagline take the
    // title's place, with the thumbnail slot underneath as on every other tile.
    case 'identity':
      return (
        <div {...TileProps} data-kind="identity">
          <IdentityHeader />
          <span className={styles.artwork}>
            <ChannelThumbnail artwork={channel.artwork} />
          </span>
        </div>
      )

    // Inert "coming soon" cell: just static, like an empty Wii slot. Hidden
    // from assistive tech entirely, because announcing an empty slot is noise
    // rather than information.
    case 'placeholder':
      return (
        <div {...TileProps} data-kind="placeholder" aria-hidden="true">
          <ChannelThumbnail artwork={channel.artwork} />
        </div>
      )

    // Navigates inside the app. <Link> updates the URL without a page reload.
    case 'internal':
      if (!channel.path) return <UnavailableTile channel={channel} />
      const transitioning = useViewTransitionState(channel.path)
      return (
        <Link
          to={channel.path}
          viewTransition
          {...TileProps}
          onClick={() => playSound('channelOpen')}
          style={transitioning && onMenu ? { viewTransitionName: 'channel-panel' } : undefined}
          aria-label={channel.ariaLabel}
        >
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
          {...TileProps}
          onClick={() => playSound('channelOpen')}
          target="_blank"
          rel="noreferrer"
          aria-label={channel.ariaLabel}
          /*
           * GUIDE (Batch 2b, step 3): DELETE this style line. Under the new
           * model `accent` is an icon tint or a full surface fill — never a
           * border colour. It is replaced by --tile-accent in tileProps above.
           */
          //style={channel.accent ? { borderColor: channel.accent } : undefined}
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
          {...TileProps}
          onClick={() => playSound('channelOpen')}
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
      <span className={styles.unavailableNote}>Coming soon</span>
    </div>
  )
}
