import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router'
import route from './Route/Route.jsx'
import AuthProvider from './Auth/AuthProvider/AuthProvider.jsx'

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <RouterProvider router={route}>
    </RouterProvider>,
  </AuthProvider>
)
