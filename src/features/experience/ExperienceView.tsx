import { experience } from '../../data/experience'
import { ChannelLayout } from '../../layouts/ChannelLayout'
import { Card } from '../../components/Card/Card'
import { ScrollMenu } from '../../components/ScrollMenu/ScrollMenu'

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
      {/**
       * Cards are presented via horizontal scroll view which can be
       * progressed using the − / + buttons
       */}
      <ScrollMenu label="Experience">
        {experience.map((experience) => (
          <Card key={experience.id} card={experience} to={`/projects/${experience.id}`} />
        ))}
      </ScrollMenu>
    </ChannelLayout>
  )
}
