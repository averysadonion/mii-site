import { ChannelLayout } from '../../layouts/ChannelLayout'
import { PhotoCard } from '../../components/PhotoCard/PhotoCard'
import { ScrollMenu } from '../../components/ScrollMenu/ScrollMenu'
import { usePhotos } from '../../hooks/usePhotos'

/**
 * Media / Photos channel — a horizontal carousel of PhotoCards.
 *
 * The photos come from a manifest in Vercel Blob (see src/data/media.ts), so
 * they arrive after the channel opens: there's a brief loading state, and a
 * fallback if the manifest is missing or fails to load.
 *
 * Uses the same ScrollMenu as Projects and Experience, so all three carousels
 * share the buttons, fade, equal card heights and scroll behaviour.
 */
export function MediaView() {
  const photos = usePhotos()

  return (
    <ChannelLayout title="Media / Photos">
      {photos.status === 'loading' ? (
        <p>Loading photos…</p>
      ) : photos.status === 'ready' && photos.photos.length ? (
        <ScrollMenu label="Photos">
          {photos.photos.map((photo) => (
            <PhotoCard key={photo.id} photo={photo} />
          ))}
        </ScrollMenu>
      ) : (
        // No manifest configured, an empty one, or a failed download
        // (the error is in the console).
        <p>Photos coming soon.</p>
      )}
    </ChannelLayout>
  )
}
