import crowdImg from '../../../assets/media/friends-channel-tile.webp'
import styles from './FriendsThumb.module.css'

/**
 * Friends channel thumbnail: a crowd of Mii faces filling the whole tile, like
 * the original Mii Channel, drifting slowly from side to side.
 */
export function FriendsThumb() {
  return (
    <span className={styles.thumb}>
      <img className={styles.crowd} src={crowdImg} alt="" decoding="async" draggable={false} />
      <span className={styles.shade} />
    </span>
  )
}
