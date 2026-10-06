import { experience } from '../../data/experience'
import { ChannelLayout } from '../../layouts/ChannelLayout'
import { Card } from '../../components/Card/Card'
import styles from '../../styles/scrollMenu.module.css'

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
      <ul className={styles.scrollMenu}>
        {/**
         * Cards are presented via horizontal scroll view which can be
         * progressed using the arrow icons
         */}
        {experience.map((experience) => (
          <li key={experience.id}>
            <Card card={experience} to={`/projects/${experience.id}`} />
          </li>
        ))}
      </ul>
    </ChannelLayout>
  )
}
