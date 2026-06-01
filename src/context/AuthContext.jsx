/**
 * context/AuthContext.jsx
 * =======================
 * React Context = a way to share data across ALL components
 * without passing props down through every level.
 *
 * Without Context:
 * App → Navbar → UserMenu (must pass user down 3 levels)
 *
 * With Context:
 * App → [Context provides user] → UserMenu reads directly from context
 *
 * What this context provides:
 * - user: the current logged-in user's data (or null if not logged in)
 * - isAuthenticated: boolean — is someone logged in?
 * - isAdmin: boolean — is the logged-in user an admin?
 * - login(tokens): save tokens and user data after successful login
 * - logout(): clear tokens and user data
 * - loading: is the app checking if a user is already logged in?
 */

import { createContext, useContext, useState, useEffect } from 'react'
import authService from '../services/authService'

// ── Step 1: Create the Context ──
// createContext() creates a new Context object
// null is the default value (used if a component isn't inside the Provider)
const AuthContext = createContext(null)


// ── Step 2: Create the Provider Component ──
// The Provider is a wrapper component that makes the context value
// available to all its children
export function AuthProvider({ children }) {
  // children = everything wrapped inside <AuthProvider>...</AuthProvider>

  // State variables:
  // user = {id, username, email, is_staff, ...} or null
  const [user, setUser] = useState(null)

  // loading = true while we're checking localStorage for existing login
  const [loading, setLoading] = useState(true)

  // ── Check if user is already logged in (on page load) ──
  // useEffect runs ONCE when the component mounts (page first loads)
  // We check localStorage for saved tokens
  useEffect(() => {
    const initAuth = async () => {
      // Get the access token from localStorage
      const token = localStorage.getItem('access_token')

      if (token) {
        try {
          // If token exists, fetch the user's profile from Django
          const userData = await authService.getProfile()
          setUser(userData)  // Save user data in state
        } catch (error) {
          // Token is expired or invalid — clear everything
          localStorage.removeItem('access_token')
          localStorage.removeItem('refresh_token')
          setUser(null)
        }
      }

      setLoading(false)  // Done checking, hide loading spinner
    }

    initAuth()
  }, [])  // [] = run only once, not on every render


  // ── Login Function ──
  // Called after successful login API response
  const login = async (tokens) => {
    // tokens = {access: "...", refresh: "..."}

    // Save tokens in localStorage (persists through browser refresh)
    localStorage.setItem('access_token', tokens.access)
    localStorage.setItem('refresh_token', tokens.refresh)

    // Fetch user profile using the new token
    const userData = await authService.getProfile()
    setUser(userData)  // Update state with user data
  }


  // ── Logout Function ──
  const logout = () => {
    // Remove tokens from localStorage
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')

    // Clear user from state
    setUser(null)
  }


  // ── Computed Values ──
  // Derived from user state (recalculated every time user changes)
  const isAuthenticated = !!user  // Convert to boolean: null → false, object → true
  const isAdmin = user?.is_staff === true  // user?.is_staff = safe access (won't crash if user is null)


  // ── Context Value ──
  // This object is what all consuming components will receive
  const contextValue = {
    user,            // Current user object or null
    isAuthenticated, // Is someone logged in?
    isAdmin,         // Is the user an admin?
    login,           // Function to call after login
    logout,          // Function to call when logging out
    loading,         // Is auth being checked?
  }

  return (
    // AuthContext.Provider makes contextValue available to all children
    <AuthContext.Provider value={contextValue}>
      {/* Don't render anything until we've checked localStorage */}
      {!loading && children}
    </AuthContext.Provider>
  )
}


// ── Step 3: Create a Custom Hook ──
// This is a convenience function so components don't import AuthContext directly
// Instead they just: import { useAuth } from '../context/AuthContext'
export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    // This error means someone tried to use useAuth() outside of AuthProvider
    throw new Error('useAuth must be used within an AuthProvider')
  }

  return context
}

export default AuthContext
