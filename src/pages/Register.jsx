/**
 * pages/Register.jsx
 * ==================
 * New user registration form.
 *
 * Steps:
 * 1. User fills in username, email, password, confirm password
 * 2. POST to /api/auth/register/
 * 3. On success → redirect to /login with success message
 */

import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import authService from '../services/authService'
import Logo from '../components/Logo'

function Register() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    password2: '',
  })
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    // Clear error for this field when user starts typing
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' })
    }
  }

  const validate = () => {
    const newErrors = {}
    if (!formData.first_name.trim()) newErrors.first_name = 'First name is required'
    if (!formData.username.trim()) newErrors.username = 'Username is required'
    if (!formData.email.trim()) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Enter a valid email'
    if (!formData.password) newErrors.password = 'Password is required'
    else if (formData.password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (formData.password !== formData.password2) newErrors.password2 = 'Passwords do not match'
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setLoading(true)
    try {
      await authService.register(formData)
      toast.success('Account created! Please log in.')
      navigate('/login')
    } catch (err) {
      const data = err.response?.data
      if (data) {
        // Django returns field-level errors like { username: ["already exists"] }
        const fieldErrors = {}
        Object.keys(data).forEach(key => {
          fieldErrors[key] = Array.isArray(data[key]) ? data[key][0] : data[key]
        })
        setErrors(fieldErrors)
      } else {
        toast.error('Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Reusable input component
  const InputField = ({ name, label, type = 'text', placeholder }) => (
    <div className="mb-3">
      <label className="form-label" style={{ fontWeight: 600, color: '#333', fontSize: '0.875rem' }}>
        {label}
      </label>
      <input
        type={type}
        name={name}
        className={`form-control ${errors[name] ? 'is-invalid' : ''}`}
        placeholder={placeholder}
        value={formData[name]}
        onChange={handleChange}
        style={{ borderRadius: '8px', padding: '11px 14px', border: errors[name] ? '2px solid #dc3545' : '2px solid #eee', fontSize: '0.95rem' }}
      />
      {errors[name] && (
        <div className="invalid-feedback" style={{ fontSize: '0.8rem' }}>
          {errors[name]}
        </div>
      )}
    </div>
  )

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)',
      display: 'flex',
      alignItems: 'center',
      padding: '40px 0',
    }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-7 col-lg-5">

            <div style={{
              background: 'white',
              borderRadius: '20px',
              padding: '2.5rem',
              boxShadow: '0 8px 40px rgba(0,0,0,0.1)',
            }}>

              {/* Header */}
              <div className="text-center mb-4">
                <div className="d-flex justify-content-center mb-2">
                   <Logo />
                 </div>
                <h2 style={{ fontWeight: 800, color: '#1a1a2e', marginTop: '0.75rem', marginBottom: '4px', fontSize: '1.7rem' }}>
                  Create Account
                </h2>
                <p style={{ color: '#999', fontSize: '0.9rem' }}>
                  Join Bookly and discover amazing books
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                {/* Name row */}
                <div className="row">
                  <div className="col-6">
                    <InputField name="first_name" label="First Name" placeholder="John" />
                  </div>
                  <div className="col-6">
                    <InputField name="last_name" label="Last Name" placeholder="Doe" />
                  </div>
                </div>

                <InputField name="username" label="Username" placeholder="johndoe123" />
                <InputField name="email" label="Email Address" type="email" placeholder="john@example.com" />
                <InputField name="password" label="Password" type="password" placeholder="Min. 6 characters" />
                <InputField name="password2" label="Confirm Password" type="password" placeholder="Repeat your password" />

                <button
                  type="submit"
                  className="btn w-100 py-3 mt-2"
                  disabled={loading}
                  style={{
                    background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)',
                    color: 'white',
                    borderRadius: '10px',
                    fontWeight: 700,
                    fontSize: '1rem',
                    border: 'none',
                    letterSpacing: '0.3px',
                  }}
                >
                  {loading ? (
                    <><span className="spinner-border spinner-border-sm me-2" role="status" />Creating Account...</>
                  ) : 'Create Account'}
                </button>
              </form>

              <p className="text-center mt-4 mb-0" style={{ fontSize: '0.9rem', color: '#666' }}>
                Already have an account?{' '}
                <Link to="/login" style={{ color: '#e63946', fontWeight: 600, textDecoration: 'none' }}>
                  Sign in here
                </Link>
              </p>

            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Register
