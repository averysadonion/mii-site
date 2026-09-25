import { experience } from '../../data/experience'
import { ChannelLayout } from '../../layouts/ChannelLayout'

/**
 * Work experience timeline.
 *
 * GUIDE (Batch 1d): replace the plain markup below with <Card>, passing NO
 * `to` prop — experience entries have no detail page, so their titles stay
 * plain text rather than becoming links.
 *
 * That is the only difference from ProjectsView. Same component, same data
 * shape; the presence or absence of `to` is what distinguishes them.
 *
 * Content for Chromatic Data and Kevares is still TODO in experience.ts, and
 * the RBC card needs confirming — see Batch 2e in docs/day-3-plan.md.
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
