import { createBrowserRouter } from 'react-router'

/**
 * Route table for the whole site.
 *
 * The inline placeholder markup below is temporary. It is replaced by
 * MenuLayout / ChannelLayout and the real channel views once those exist.
 */
export const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <main>
        <h1>Wii Menu Portfolio</h1>
        <p>Router is wired up. Channel grid and internal routes come next.</p>
      </main>
    ),
  },
  {
    // Catch-all: anything that is not a known route lands here instead of
    // rendering a blank page.
    path: '*',
    element: (
      <main>
        <h1>Channel not found</h1>
        <p>That address does not match a channel.</p>
      </main>
    ),
  },
])
