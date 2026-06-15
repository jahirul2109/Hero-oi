import React, { Suspense } from 'react'
import { createBrowserRouter, useLoaderData } from 'react-router'
import Root from '../Root/Root'
import Home from '../Pages/Home/Home'
import Apps from '../Pages/allApps/Apps'
import AppDetails from '../Pages/AppDetails/AppDetails'
import Installs from '../Pages/InstallsList/Installs'
import SignIn from '../Pages/SignIn-Signup/SignIn'
import SingnUp from '../Pages/SignIn-Signup/SingnUp'
import PrivateRoute from '../PrivateRoute/PrivateRoute'
import Dashborad from '../Pages/dashboard/Dashborad'
const route = createBrowserRouter([
    {
        path: '/',
        errorElement: <div>Loading........</div>,
        Component: Root,
        children: [
            {
                index: true,
                loader: () => fetch('/data.json'),
                element: <Suspense fallback={<div> Loading....</div>}> <Home></Home> </Suspense>
            },
            {
                path: 'apps',
                loader: () => fetch('/data.json'),
                Component: Apps
            },
            {
                path: 'details/:id',
                loader: ({ params }) => fetch('/data.json'),
                element:  <AppDetails></AppDetails> 
            },
            {
                path: 'installs',
                element: <PrivateRoute>
                    <Installs></Installs>
                </PrivateRoute>
            },
            {
                path: '/signIn',
                Component: SignIn
            },
            {
                path: '/signUp',
                Component: SingnUp
            },
            {
                path: '/dashborad',
                // element:<Dashborad></Dashborad>
                element: <PrivateRoute><Dashborad></Dashborad></PrivateRoute>
            }
        ]
    }
])

export default route