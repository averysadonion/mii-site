import { projects } from '../../data/projects'
import { ChannelLayout } from '../../layouts/ChannelLayout'
import { Card } from '../../components/Card/Card'
import { ScrollMenu } from '../../components/ScrollMenu/ScrollMenu'

/**
 * Index of featured projects. Each entry links to its own detail route.
 *
 * Card owns the linking and ScrollMenu owns the list semantics (its <ul>/<li>
 * is what makes a screen reader announce "list, 5 items"), so this view only
 * supplies the data.
 */
export function ProjectsView() {
  return (
    <ChannelLayout title="Projects">
      {/**
       * Cards are presented via horizontal scroll view which can be
       * progressed using the − / + buttons
       */}
      <ScrollMenu label="Projects">
        {projects.map((project) => (
          <Card key={project.id} card={project} to={`/projects/${project.id}`} />
        ))}
      </ScrollMenu>
    </ChannelLayout>
  )
}
