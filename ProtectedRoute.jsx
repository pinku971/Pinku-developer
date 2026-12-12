import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

/**
 * Gate for owner-only routes. While auth is loading, show a spinner.
 * Redirects unauthenticated (or non-owner) users to the login page.
 */
export default function ProtectedRoute({ children }) {
  const { isOwner, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="h-8 w-8 animate-spin rounded-full border-2 border-brand-500 border-t-transparent" />
      </div>
    )
  }

  if (!isOwner) {
    return <Navigate to="/admin/login" replace state={{ from: location }} />
  }

  return children
}