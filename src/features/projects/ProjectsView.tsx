import { Link } from 'react-router'
import { projects } from '../../data/projects'
import { ChannelLayout } from '../../layouts/ChannelLayout'

/** Index of featured projects. Each entry links to its own detail route. */
export function ProjectsView() {
  return (
    <ChannelLayout title="Projects">
      <ul>
        {projects.map((project) => (
          <li key={project.id}>
            <h3>
              <Link to={`/projects/${project.id}`}>{project.title}</Link>
            </h3>
            <p>{project.subtitle}</p>
            <p>{project.description}</p>
          </li>
        ))}
      </ul>
    </ChannelLayout>
  )
}
