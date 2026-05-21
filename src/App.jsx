import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './layouts/AppLayout'
import Landing from './pages/Landing'
import JobListing from './pages/JobListing'
import OnBoarding from './pages/OnBoarding'
import Job from './pages/Job'
import PostJob from './pages/PostJob'
import SavedJobs from './pages/SavedJobs'
import MyJob from './pages/MyJob'
import './App.css'
import './index.css'
import ProtectedRoutes from './components/ProtectedRoutes'

const router = createBrowserRouter([
  {
    element:<AppLayout />,
    children:[
      {
        path:'/',
        element: <Landing />
      },
      {
        path:'/onboarding',
        element: (
          <ProtectedRoutes>
            <OnBoarding />
          </ProtectedRoutes>
        )
      },
      {
        path:'/jobs',
        element: (
          <ProtectedRoutes>
            <JobListing />
          </ProtectedRoutes>
        )
      },
      {
        path:'/job/:id',
        element: (
          <ProtectedRoutes>
            <Job />
          </ProtectedRoutes>
        )
      },
      {
        path:'/post-job',
        element: (
          <ProtectedRoutes>
            <PostJob />
          </ProtectedRoutes>
        )
      },
      {
        path:'/saved-jobs',
        element: (
          <ProtectedRoutes>
            <SavedJobs />
          </ProtectedRoutes>
        )
      },
      {
        path:'/myJobs',
        element: (
          <ProtectedRoutes>
            <MyJob />
          </ProtectedRoutes>
        )
      },
    ]
  }
])


const App = () => {


  return (
    <RouterProvider router={router} />
  )
}

export default App
