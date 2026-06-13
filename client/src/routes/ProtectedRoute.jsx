import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { ROUTES } from '../constants/routes'

/**
 * ProtectedRoute
 *
 * - While auth state is loading → render nothing (avoids flash-redirect)
 * - Token present  → render children
 * - Token missing  → redirect to /login, preserving the attempted path in
 *                    location.state so LoginPage can send the user back after
 *                    a successful login.
 */
export default function ProtectedRoute({ children }) {
  const { token, loading } = useAuth()
  const location           = useLocation()

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-10 h-10 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!token) {
    return (
      <Navigate
        to={ROUTES.LOGIN}
        state={{ from: location }}
        replace
      />
    )
  }

  return children
}
