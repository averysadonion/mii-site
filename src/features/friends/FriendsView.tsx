import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import plazaImg from '../../assets/media/friends-plaza.webp'
import { setMusicTrack } from '../../audio/music'
import { BackButton } from '../../components/BackButton/BackButton'
import { FriendMii } from '../../components/FriendMii/FriendMii'
import { getAnimationUrl } from '../../components/FriendMii/friendMedia'
import { friends } from '../../data/friends'
import { preloadAnimations } from '../../hooks/useMiiAnimation'
import { getSpot } from './crowdLayout'
import styles from './FriendsView.module.css'

/**
 * Friends channel: colleagues as Miis in a park, each a link to their website.
 *
 *   ┌──────────────────────────────────┐  a slim, empty bar
 *   │            the plaza             │
 *   │     ☺     ☺     ☺     ☺          │  .stage, the window you look through
 *   │  ☺     ☺     ☺     ☺             │  .scene, the picture and everyone in it
 *   ├──────────────────────────────────┤
 *   │ Back   Select a Mii…  8 friends ●│
 *   └──────────────────────────────────┘
 *
 * It fills the screen rather than using ChannelLayout, whose white page and
 * centred column don't suit a place you look around in.
 *
 * On a screen too narrow for the whole plaza the scene is wider than the
 * stage, and you swipe sideways to look along it.
 */
export function FriendsView() {
  const [activeId, setActiveId] = useState<string>()
  const stage = useRef<HTMLDivElement>(null)

  // Start in the middle of the plaza, by the fountain, not at its left end.
  useLayoutEffect(() => {
    const element = stage.current
    if (element) element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2
  }, [])

  // The plaza has its own music; leaving by any route brings the menu's back.
  useEffect(() => {
    setMusicTrack('plaza')
    return () => setMusicTrack('menu')
  }, [])

  // Returning the stop function makes it the cleanup, for leaving the channel.
  useEffect(
    () => preloadAnimations(friends.flatMap((friend) => getAnimationUrl(friend.id) ?? [])),
    [],
  )

  return (
    <section className={styles.panel} aria-label="Friends">
      <h2 className={styles.heading}>Friends</h2>
      <div className={styles.topBar} />

      <div className={styles.stage} ref={stage}>
        <div className={styles.scene}>
          {/* Tapping the background puts away an open bubble. */}
          <img
            className={styles.plaza}
            src={plazaImg}
            alt=""
            draggable={false}
            onPointerDown={() => setActiveId(undefined)}
          />
          <ul className={styles.crowd}>
            {friends.map((friend, index) => (
              <FriendMii
                key={friend.id}
                friend={friend}
                style={getSpot(index, friends.length)}
                active={activeId === friend.id}
                onActivate={() => setActiveId(friend.id)}
                // Only if it's still this one: the next Mii may already have it.
                onDeactivate={() =>
                  setActiveId((current) => (current === friend.id ? undefined : current))
                }
              />
            ))}
          </ul>
        </div>
      </div>

      <footer className={styles.bottomBar}>
        <BackButton />
        <p className={styles.hint}>Select a Mii to visit their website</p>
        <p className={styles.counter}>
          {friends.length} {friends.length === 1 ? 'friend' : 'friends'} online
          <span className={styles.light} />
        </p>
      </footer>
    </section>
  )
}
