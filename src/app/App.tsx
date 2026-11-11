import { RouterProvider } from 'react-router'
import { router } from './router'
import { Analytics } from "@vercel/analytics/next"

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <Analytics />
    </>
  )
}

export default App
