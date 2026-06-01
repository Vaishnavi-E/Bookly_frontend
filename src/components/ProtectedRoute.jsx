/**
 * components/ProtectedRoute.jsx
 * ==============================
 * A wrapper component that guards routes from unauthorized access.
 *
 * Usage:
 * <ProtectedRoute>          → requires login
 * <ProtectedRoute adminOnly> → requires login + admin status
 *
 * If user is not logged in → redirect to /login
 * If user is not admin (but adminOnly=true) → redirect to /
 */

import { Navigate } from 'react-router-dom'
// Navigate = redirect component (like a redirect in traditional web dev)

import { useAuth } from '../context/AuthContext'

function ProtectedRoute({ children, adminOnly = false }) {
  // children = the protected component (e.g., <Dashboard />)
  // adminOnly = does this route require admin access?

  const { isAuthenticated, isAdmin } = useAuth()

  // ── Check 1: Is the user logged in? ──
  if (!isAuthenticated) {
    // Not logged in → go to login page
    // replace={true} replaces the current history entry
    // (so clicking Back doesn't return to the protected page)
    return <Navigate to="/login" replace />
  }

  // ── Check 2: Is admin access required? ──
  if (adminOnly && !isAdmin) {
    // Logged in but not admin → go to home page
    return <Navigate to="/" replace />
  }

  // ── All checks passed → render the protected component ──
  return children
}

export default ProtectedRoute
