import type { ComponentType } from 'react'
import { getIcon } from '../ChannelArtwork/ChannelArtwork'
import styles from './ChannelThumbnail.module.css'
import { AboutThumb } from './thumbnails/AboutThumb'
import { DiscThumb } from './thumbnails/DiscThumb'
import { GitHubThumb, LinkedInThumb } from './thumbnails/BrandThumb'
import { ExperienceThumb } from './thumbnails/ExperienceThumb'
import { FriendsThumb } from './thumbnails/FriendsThumb'
import { MediaThumb } from './thumbnails/MediaThumb'
import { ProjectsThumb } from './thumbnails/ProjectsThumb'
import { ResumeThumb } from './thumbnails/ResumeThumb'
import { StaticThumb } from './thumbnails/StaticThumb'

/**
 * ChannelThumbnail — the animated banner inside a channel tile.
 *
 * Looks up `channel.artwork` in THUMBNAILS. Any key without a thumbnail yet
 * falls back to its Lucide icon from ChannelArtwork, so tiles can be converted
 * one at a time and the grid never shows an empty slot in between.
 *
 * Decorative: the tile's aria-label already names the channel, so the whole
 * frame is hidden from screen readers.
 */

/*
 * ============================================================================
 * GUIDE: adding a thumbnail (Phase 1c in docs/remaining-plan.md)
 * ============================================================================
 *
 *   1. Create thumbnails/MediaThumb.tsx and thumbnails/MediaThumb.module.css.
 *      The component takes no props. Its root should fill the frame:
 *
 *        .thumb { position: absolute; inset: 0; }
 *
 *   2. Import it here and add it to the map, keyed by the artwork string used
 *      in channels.ts:
 *
 *        import { MediaThumb } from './thumbnails/MediaThumb'
 *        const THUMBNAILS = { media: MediaThumb }
 *
 *   3. Animate only `transform` and `opacity`. The reduced-motion and
 *      paused-while-open rules in ChannelThumbnail.module.css already apply to
 *      everything inside the frame, so a thumbnail needs no media queries of
 *      its own. Design its FIRST frame to look complete: that is what
 *      reduced-motion visitors see.
 */
const THUMBNAILS: Record<string, ComponentType> = {
  identity: DiscThumb,
  about: AboutThumb,
  projects: ProjectsThumb,
  experience: ExperienceThumb,
  resume: ResumeThumb,
  media: MediaThumb,
  friends: FriendsThumb,
  github: GitHubThumb,
  linkedin: LinkedInThumb,
  'coming-soon': StaticThumb,
}

type ChannelThumbnailProps = {
  artwork: string
}

export function ChannelThumbnail({ artwork }: ChannelThumbnailProps) {
  const Thumb = THUMBNAILS[artwork]

  return (
    <span className={styles.frame} aria-hidden="true">
      {Thumb ? <Thumb /> : getIcon(artwork)}
    </span>
  )
}
