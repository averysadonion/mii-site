import { photos } from '../../data/media'
import { ChannelLayout } from '../../layouts/ChannelLayout'
import { PhotoCard } from '../../components/PhotoCard/PhotoCard'
import { ScrollMenu } from '../../components/ScrollMenu/ScrollMenu'

/**
 * Media / Photos channel — a horizontal carousel of PhotoCards.
 *
 * Uses the same ScrollMenu as Projects and Experience, so all three carousels
 * share the buttons, fade, equal card heights and scroll behaviour.
 */
export function MediaView() {
  return (
    <ChannelLayout title="Media / Photos">
      {/*
       * A ternary rather than `photos.length && …`: with &&, an empty array
       * makes the expression evaluate to 0, and React renders that 0 as text.
       */}
      {photos.length ? (
        <ScrollMenu label="Photos">
          {photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </ScrollMenu>
      ) : (
        // TODO: remove once src/data/media.ts has photos.
        <p>Photos coming soon.</p>
      )}
    </ChannelLayout>
  )
}
