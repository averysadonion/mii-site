import { createBrowserRouter, Link } from 'react-router'
import { AboutView } from '../features/about/AboutView'
import { ContactView } from '../features/contact/ContactView'
import { ExperienceView } from '../features/experience/ExperienceView'
import { FriendsView } from '../features/friends/FriendsView'
import { InterestsView } from '../features/interests/InterestsView'
import { MediaView } from '../features/media/MediaView'
import { ProjectDetailView } from '../features/projects/ProjectDetailView'
import { ProjectsView } from '../features/projects/ProjectsView'
import { MenuLayout } from '../layouts/MenuLayout'

/**
 * Route table for the whole site.
 *
 * MenuLayout is the parent, so the grid and dock stay mounted while a channel
 * is open. Every child below renders into MenuLayout's <Outlet />.
 *
 * Child paths have no leading slash: they are relative to the parent's "/",
 * so "about" becomes /about.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: <MenuLayout />,
    children: [
      { path: 'about', element: <AboutView /> },
      { path: 'experience', element: <ExperienceView /> },
      { path: 'projects', element: <ProjectsView /> },
      { path: 'projects/:projectId', element: <ProjectDetailView /> },
      { path: 'friends', element: <FriendsView /> },
      { path: 'interests', element: <InterestsView /> },
      { path: 'media', element: <MediaView /> },
      { path: 'contact', element: <ContactView /> },
    ],
  },
  {
    // Anything unrecognised lands here instead of rendering a blank page.
    path: '*',
    element: (
      <main>
        <h1>Channel not found</h1>
        <p>That address does not match a channel.</p>
        {/* A <Link>, not an <a>: a full page load would stop the music. */}
        <Link to="/">Back to the menu</Link>
      </main>
    ),
  },
])
