/**
 * pages/Login.jsx
 * ===============
 * User login form.
 *
 * Steps when user logs in:
 * 1. User fills in username + password
 * 2. Axios POST to /api/auth/login/
 * 3. Django returns { access, refresh } tokens
 * 4. We call auth.login(tokens) which:
 *    a. Saves tokens to localStorage
 *    b. Fetches user profile
 *    c. Updates the AuthContext state
 * 5. Redirect to home or admin dashboard
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { useAuth } from '../context/AuthContext'
import authService from '../services/authService'
import Logo from '../components/Logo'

function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()   // Get login function from context

  // Form state
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)  // Show spinner during request
  const [error, setError] = useState('')          // Error message display

  // Handle input changes
  const handleChange = (e) => {
    // e.target.name = the input's name attribute (e.g., "username")
    // e.target.value = what the user typed
    // Spread operator (...) copies all existing formData fields
    // Then override only the changed field
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError('')  // Clear error when user starts typing
  }

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()  // Prevent page refresh on form submit

    // Basic validation
    if (!formData.username || !formData.password) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    setError('')

    try {
      // Step 1: Call login API
      const tokens = await authService.login(formData)
      // tokens = { access: "eyJ...", refresh: "eyJ..." }

      // Step 2: Save tokens and fetch user profile
      await login(tokens)

      // Step 3: Show success message
      toast.success('Welcome back!')

      // Step 4: Redirect (admin goes to dashboard, others go home)
      // We need to check if admin after login — use a quick check
      const user = JSON.parse(atob(tokens.access.split('.')[1]))
      // JWT tokens have 3 parts separated by dots: header.payload.signature
      // atob() decodes base64 → gives us the payload as a JSON string
      // The payload contains user info

      navigate('/')  // Always go home; dashboard link is in navbar

    } catch (err) {
      // Django returns 401 with error details if credentials are wrong
      setError('Invalid username or password. Please try again.')
      toast.error('Login failed!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '80vh',
      background: '#fafafa',
      display: 'flex',
      alignItems: 'center',
      padding: '40px 0',
    }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">

            <div style={{
              background: 'white',
              borderRadius: '16px',
              padding: '2.5rem',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
            }}>

              {/* Header */}
              <div className="text-center mb-4">
                <div className="d-flex justify-content-center mb-2">
                   <Logo />
                 </div>
                <h2 style={{ fontWeight: 800, color: '#1a1a2e', marginTop: '1rem', marginBottom: '4px' }}>
                  Welcome Back
                </h2>
                <p style={{ color: '#999', fontSize: '0.9rem' }}>
                  Sign in to your Bookly account
                </p>
              </div>

              {/* Error Alert */}
              {error && (
                <div className="alert alert-danger py-2" style={{ fontSize: '0.9rem', borderRadius: '8px' }}>
                  {error}
                </div>
              )}

              {/* Login Form */}
              <form onSubmit={handleSubmit}>

                {/* Username */}
                <div className="mb-3">
                  <label className="form-label" style={{ fontWeight: 600, color: '#333', fontSize: '0.9rem' }}>
                    Username
                  </label>
                  <input
                    type="text"
                    name="username"          // name must match formData key
                    className="form-control"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    style={{ borderRadius: '8px', padding: '12px', border: '2px solid #eee' }}
                  />
                </div>

                {/* Password */}
                <div className="mb-4">
                  <label className="form-label" style={{ fontWeight: 600, color: '#333', fontSize: '0.9rem' }}>
                    Password
                  </label>
                  <input
                    type="password"          // type="password" hides the input
                    name="password"
                    className="form-control"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    style={{ borderRadius: '8px', padding: '12px', border: '2px solid #eee' }}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="btn w-100 py-3"
                  disabled={loading}  // Disable button while loading
                  style={{
                    background: '#1a1a2e', color: 'white',
                    borderRadius: '8px', fontWeight: 700, fontSize: '1rem',
                  }}
                >
                  {loading ? (
                    // Show spinner when loading
                    <span className="spinner-border spinner-border-sm me-2" role="status" />
                  ) : null}
                  {loading ? 'Signing In...' : 'Sign In'}
                </button>

              </form>

              {/* Register Link */}
              <p className="text-center mt-3 mb-0" style={{ fontSize: '0.9rem', color: '#666' }}>
                Don't have an account?{' '}
                <Link to="/register" style={{ color: '#e63946', fontWeight: 600, textDecoration: 'none' }}>
                  Register here
                </Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
