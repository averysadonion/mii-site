import type { Photo } from '../../data/types'
import { playHoverSound } from '../../audio/soundEffects'
import styles from './PhotoCard.module.css'

/**
 * PhotoCard — the Media channel's variant of Card: one photo and its caption.
 *
 *   ┌───────────────────────┐
 *   │ ┌───────────────────┐ │
 *   │ │                   │ │
 *   │ │                   │ │
 *   │ │      [ photo ]    │ │  frame, 4:5 portrait — most of the card
 *   │ │                   │ │
 *   │ │                   │ │
 *   │ └───────────────────┘ │
 *   │      caption text     │
 *   └───────────────────────┘
 *
 * Shares Card's surface — border, radius, shadow, hover — so the two read as
 * one design language, but drops the header, links and description.
 *
 * <figure> and <figcaption> rather than <div> and <p>: that pairing is what
 * tells assistive tech the caption belongs to this image.
 */

type PhotoCardProps = {
  photo: Photo
}

export function PhotoCard({ photo }: PhotoCardProps) {
  return (
    <figure className={styles.photoCard} onPointerEnter={playHoverSound}>
      {/*
       * The frame reserves the photo's space via aspect-ratio before the image
       * decodes, so nothing shifts on load. Its gradient shows through as a
       * placeholder while the image is still arriving.
       *
       * Loaded eagerly (the default), not lazily: in the ScrollMenu the photos
       * to the side would otherwise wait until they scrolled close before even
       * starting to download, and pop in as you step through.
       */}
      <div className={styles.frame}>
        <picture>
          {photo.still ? (
            <source media="(prefers-reduced-motion: reduce)" srcSet={photo.still} />
          ) : null}
          <img className={styles.image} src={photo.src} alt={photo.alt} decoding="async" />
        </picture>
      </div>
      {/* Skipped when there's no caption, so the card doesn't keep an empty gap. */}
      {photo.caption ? <figcaption className={styles.caption}>{photo.caption}</figcaption> : null}
    </figure>
  )
}
