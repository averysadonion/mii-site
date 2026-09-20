import { useParams } from 'react-router'
import { findProjectById } from '../../data/projects'
import { ChannelLayout } from '../../layouts/ChannelLayout'

/**
 * One project, looked up from the URL.
 *
 * `useParams()` reads the ":projectId" part of /projects/:projectId. It is
 * typed as possibly undefined, and findProjectById can also return undefined,
 * so TypeScript refuses to compile until the "no such project" case is
 * handled. That check is what stops a mistyped URL from crashing the page.
 */
export function ProjectDetailView() {
  const { projectId } = useParams()
  const project = projectId ? findProjectById(projectId) : undefined

  if (!project) {
    return (
      <ChannelLayout title="Project not found">
        <p>That project does not exist.</p>
      </ChannelLayout>
    )
  }

  // Past this point TypeScript knows `project` is a Card, not undefined.
  return (
    <ChannelLayout title={project.title}>
      <p>{project.subtitle}</p>
      <p>{project.date}</p>
      <p>{project.description}</p>

      {project.problem ? (
        <section>
          <h3>Problem</h3>
          <p>{project.problem}</p>
        </section>
      ) : null}

      {project.contributions ? (
        <section>
          <h3>Contributions</h3>
          <ul>
            {project.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}

      {project.outcomes ? (
        <section>
          <h3>Outcomes</h3>
          <ul>
            {project.outcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      ) : null}
    </ChannelLayout>
  )
}
