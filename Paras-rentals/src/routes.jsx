import React from 'react'
import Layout, { RootProviders } from './components/Layout'
import OwnerLayout from './pages/Owner/Layout'
import Home from './pages/Home'
import Cars from './pages/Cars'
import CarDetails from './pages/CarDetails'
import About from './pages/Owner/About'
import Inquiry from './pages/Inquiry'
import Coupons from './pages/Coupons'
import Sitemap from './pages/Sitemap'
import MyBookings from './pages/MyBookings'
import VerifyEmail from './pages/VerifyEmail'
import Dashboard from './pages/Owner/Dashboard'
import AddCar from './pages/Owner/AddCar'
import ManageCars from './pages/Owner/ManageCars'
import ManageBookings from './pages/Owner/ManageBookings'
import ManageQueries from './pages/Owner/ManageQueries'
import NotFound from './pages/NotFound'

export const routes = [
  {
    path: '/',
    element: <RootProviders />,
    children: [
      {
        element: <Layout />,
        children: [
          { index: true, element: <Home /> },
          { path: 'cars', element: <Cars /> },
          { path: 'car-details/:id', element: <CarDetails /> },
          { path: 'about-us', element: <About /> },
          { path: 'inquiry', element: <Inquiry /> },
          { path: 'coupons', element: <Coupons /> },
          { path: 'sitemap', element: <Sitemap /> },
          { path: 'my-bookings', element: <MyBookings /> },
          { path: 'verify-email', element: <VerifyEmail /> },
          { path: '*', element: <NotFound /> },
        ],
      },
      {
        path: 'owner',
        element: <OwnerLayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: 'add-car', element: <AddCar /> },
          { path: 'manage-cars', element: <ManageCars /> },
          { path: 'manage-bookings', element: <ManageBookings /> },
          { path: 'manage-Queries', element: <ManageQueries /> },
        ],
      },
    ],
  },
]
