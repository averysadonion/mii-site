import { identity } from '../../data/identity'
import { ChannelLayout } from '../../layouts/ChannelLayout'

export function ContactView() {
  const hasEmail = identity.email !== 'TODO'

  return (
    <ChannelLayout title="Contact">
      {hasEmail ? (
        <p>
          <a href={`mailto:${identity.email}`}>{identity.email}</a>
        </p>
      ) : (
        // TODO: Day 3 adds the real email plus a copy-to-clipboard action.
        <p>Email address not set yet.</p>
      )}
    </ChannelLayout>
  )
}
