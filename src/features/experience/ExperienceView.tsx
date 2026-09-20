import { experience } from '../../data/experience'
import { ChannelLayout } from '../../layouts/ChannelLayout'

/**
 * Work experience timeline.
 *
 * Renders straight from experience.ts. Day 3 fills in the content and Day 2
 * styles it; the real Card component replaces this plain markup.
 */
export function ExperienceView() {
  return (
    <ChannelLayout title="Experience">
      <ul>
        {experience.map((role) => (
          <li key={role.id}>
            <h3>{role.title}</h3>
            <p>
              {role.subtitle} · {role.date}
            </p>
            <p>{role.description}</p>
          </li>
        ))}
      </ul>
    </ChannelLayout>
  )
}
