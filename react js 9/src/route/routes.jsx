import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from '../pages/home'
import Profile from '../pages/profile'
import Contact from '../pages/contact'
import NotFound from '../pages/notfound'
import Layout from '../components/Layout'

export default function Routes() {
  const router = createBrowserRouter([
    {
      element: <Layout />,
      children: [
        {
          path: "/",
          element: <Home />
        },
        {
          path: "/profile",
          element: <Profile />
        },
        {
          path: "/contact",
          element: <Contact />
        },
        {
          path: "*",
          element: <NotFound />
        }
      ]
    }
  ])

  return <RouterProvider router={router} />
}