import { createBrowserRouter,RouterProvider } from "react-router-dom";
import Home from "../pages/home"
import Profile from "../pages/profile"
import Contact from "../pages/contact";
import Huhuh from "../pages/notfound";

export default function Router () {
    const router = createBrowserRouter([
        {
            path : "*",
            element : <Huhuh/> 
        },
        {
            path : "/",
            element: <Home/>
        },
        {
            path: "/profile",
            element: <Profile/>
        },
        {
            path: "/contact",
            element: <Contact/>
        }
    ])

    return <RouterProvider router = {router}/>
}