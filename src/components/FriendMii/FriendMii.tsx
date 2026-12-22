import { ArrowUpRight } from 'lucide-react'
import { useRef, useState } from 'react'
import type { CSSProperties, MouseEvent } from 'react'
import { playHoverSound, playSound } from '../../audio/soundEffects'
import type { Friend } from '../../data/types'
import { useMiiAnimation } from '../../hooks/useMiiAnimation'
import { getAnimationUrl, getStillUrl } from './friendMedia'
import styles from './FriendMii.module.css'

type FriendMiiProps = {
  friend: Friend
  /** Where to stand, from crowdLayout.ts. */
  style: CSSProperties
  /** Whether this is the one Mii currently showing its bubble. */
  active: boolean
  onActivate: () => void
  onDeactivate: () => void
}

/**
 * One Mii in the plaza: a link to that person's website.
 *
 * Pointing at it (or reaching it with the keyboard) makes it active: the
 * bubble pops up, the ring lights on the ground and the Mii waves.
 *
 * Touch screens have no hover, so there the first tap makes it active and a
 * second tap follows the link. That's why "active" is React state passed in
 * by the plaza rather than a CSS :hover: a tap has to be able to set it, and
 * only one Mii may have it at a time.
 */
export function FriendMii({ friend, style, active, onActivate, onDeactivate }: FriendMiiProps) {
  const animation = useMiiAnimation(getAnimationUrl(friend.id), active)
  // Which address has finished loading, so the swap never shows a blank frame.
  const [loaded, setLoaded] = useState<string>()
  const waving = active && animation !== undefined && loaded === animation

  // Set as a tap starts, while we can still tell if this Mii was already active.
  const firstTap = useRef(false)

  function handleClick(event: MouseEvent) {
    if (firstTap.current) {
      firstTap.current = false
      event.preventDefault()
      onActivate()
      return
    }
    playSound('channelOpen')
  }

  return (
    <li className={styles.spot} style={style}>
      <a
        className={styles.mii}
        href={friend.href}
        target="_blank"
        rel="noreferrer"
        // Spelled out, because the bubble and the name label would otherwise
        // both be read, and neither says that a new tab opens.
        aria-label={`${friend.name}${friend.role ? `, ${friend.role}` : ''}. Visit website (opens in a new tab)`}
        data-active={active}
        data-waving={waving}
        onPointerEnter={(event) => {
          if (event.pointerType === 'touch') return
          playHoverSound(event)
          onActivate()
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== 'touch') onDeactivate()
        }}
        onPointerDown={(event) => {
          firstTap.current = event.pointerType === 'touch' && !active
        }}
        // A press that turned into a scroll never becomes a click.
        onPointerCancel={() => {
          firstTap.current = false
        }}
        onFocus={(event) => {
          // Clicks and taps focus the link too; only the keyboard counts here.
          if (event.currentTarget.matches(':focus-visible')) onActivate()
        }}
        onBlur={onDeactivate}
        onKeyDown={(event) => {
          if (event.key === 'Escape') onDeactivate()
        }}
        onClick={handleClick}
      >
        <span className={styles.shadow} />
        <span className={styles.ring} />
        <span className={styles.figure}>
          <img className={styles.still} src={getStillUrl(friend.id)} alt="" draggable={false} />
          {animation ? (
            <img
              className={styles.animation}
              src={animation}
              alt=""
              draggable={false}
              onLoad={() => setLoaded(animation)}
            />
          ) : null}
        </span>
        <span className={styles.label}>{friend.name}</span>
        <span className={styles.bubble}>
          <span className={styles.name}>{friend.name}</span>
          {friend.role ? <span className={styles.role}>{friend.role}</span> : null}
          <span className={styles.visit}>
            Visit website
            <ArrowUpRight className={styles.arrow} aria-hidden="true" />
          </span>
        </span>
      </a>
    </li>
  )
}
