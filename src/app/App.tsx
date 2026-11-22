import { RouterProvider } from 'react-router'
import { router } from './router'
import { Analytics } from '@vercel/analytics/react'
import { StartupScreen } from '../components/StartupScreen/StartupScreen'

function App() {
  return (
    <>
      <RouterProvider router={router} />
      {/* Outside the router, so it appears once per page load, not per route. */}
      <StartupScreen />
      <Analytics />
    </>
  )
}

export default App
