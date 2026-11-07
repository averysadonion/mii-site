import { photos } from '../../../data/media'
import { getIcon } from '../../ChannelArtwork/ChannelArtwork'
import styles from './MediaThumb.module.css'

/**
 * Media channel thumbnail: the first two photos in media.ts as tilted polaroids,
 * one stacked over the other. They sway gently at rest and fan apart when the
 * tile is hovered or focused.
 *
 *        ┌──────┐
 *     ┌──┴───┐  │   ← back: tilted right, offset right
 *     │      │  │
 *     │      │──┘   ← front: tilted left, offset left
 *     │      │
 *     └──────┘      thick bottom border = the polaroid look
 */
const [backPhoto, frontPhoto] = photos

export function MediaThumb() {
  // Needs both photos; until then keep the tile's icon rather than half a stack.
  if (!backPhoto || !frontPhoto) return getIcon('media')

  return (
    <span className={styles.thumb}>
      {/*
       * Back first: later siblings paint on top, so DOM order is stacking order
       * and no z-index is needed.
       *
       * alt="" because the whole frame is decorative (ChannelThumbnail hides
       * it from screen readers). draggable={false} stops a ghost copy of the
       * photo following the cursor if someone click-drags the tile.
       */}
      <span className={`${styles.polaroid} ${styles.back}`}>
        <img
          className={styles.photo}
          src={backPhoto.src}
          alt=""
          decoding="async"
          draggable={false}
        />
      </span>
      <span className={`${styles.polaroid} ${styles.front}`}>
        <img
          className={styles.photo}
          src={frontPhoto.src}
          alt=""
          decoding="async"
          draggable={false}
        />
      </span>
    </span>
  )
}
