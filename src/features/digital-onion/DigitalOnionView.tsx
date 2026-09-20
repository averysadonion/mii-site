import { digitalOnion } from '../../data/projects'
import { ChannelLayout } from '../../layouts/ChannelLayout'

/** Digital Onion case study. Same Card shape as a project, own top-level route. */
export function DigitalOnionView() {
  return (
    <ChannelLayout title={digitalOnion.title}>
      <p>{digitalOnion.description}</p>

      {digitalOnion.contributions ? (
        <section>
          <h3>What I did</h3>
          <ul>
            {digitalOnion.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {digitalOnion.outcomes ? (
        <section>
          <h3>Outcomes</h3>
          <ul>
            {digitalOnion.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </ChannelLayout>
  )
}
