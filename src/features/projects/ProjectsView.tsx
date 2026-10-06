import { projects } from '../../data/projects'
import { ChannelLayout } from '../../layouts/ChannelLayout'
import { Card } from '../../components/Card/Card'
import styles from '../../styles/scrollMenu.module.css'

/**
 * Index of featured projects. Each entry links to its own detail route.
 *
 * Card owns the linking, so this view only supplies the data and the list
 * semantics — the <ul>/<li> is what makes a screen reader announce
 * "list, 3 items".
 */
export function ProjectsView() {
  return (
    <ChannelLayout title="Projects">
      <ul className={styles.scrollMenu}>
        {/**
         * Cards are presented via horizontal scroll view which can be
         * progressed using the arrow icons
         */}
        {projects.map((project) => (
          <li key={project.id}>
            <Card card={project} to={`/projects/${project.id}`} />
          </li>
        ))}
      </ul>
    </ChannelLayout>
  )
}
