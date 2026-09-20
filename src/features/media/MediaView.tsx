import { ChannelLayout } from '../../layouts/ChannelLayout'

export function MediaView() {
  return (
    <ChannelLayout title="Media / Photos">
      {/* TODO: this channel comes from the mockup, not the spec. Its content
          still needs to be decided — photos, demos, or something else. */}
      <p>Snapshots, events, and random moments go here.</p>
    </ChannelLayout>
  )
}
