import { createBrowserRouter, Navigate } from 'react-router-dom'
import PageLayout from './PageLayout'
import LoginPage from './components/login/LoginPage'
import HomePage from './components/home/HomePage'
import CreateAccountPage from './components/login/CreateAccountPage'
import ForgotPasswordPage from './components/login/ForgotPasswordPage'
import ResetPasswordPage from './components/login/ResetPasswordPage'
import ProtectedRoute from './components/auth/ProtectedRoute'
import GuestRoute from './components/auth/GuestRoute'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PageLayout />,
    children: [
      {
        index: true,
        path: 'home',
        element: (
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        ),
      },
      {
        path: 'log-in',
        element: (
          <GuestRoute>
            <LoginPage />
          </GuestRoute>
        ),
      },
      {
        path: 'create-account',
        element: (
          <GuestRoute>
            <CreateAccountPage />
          </GuestRoute>
        ),
      },
      {
        path: 'forgot-password',
        element: (
          <GuestRoute>
            <ForgotPasswordPage />
          </GuestRoute>
        ),
      },
      {
        path: 'reset-password',
        element: (
          <GuestRoute>
            <ResetPasswordPage />
          </GuestRoute>
        ),
      },
    ],
  },
  {
    path: '*',
    element: <Navigate to="/" replace />,
  },
])
