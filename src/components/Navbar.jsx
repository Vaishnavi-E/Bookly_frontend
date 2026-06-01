/**
 * components/Navbar.jsx
 * =====================
 * The top navigation bar that appears on every page.
 *
 * Features:
 * - Bookly logo
 * - Navigation links (Home, About, Books, Contact)
 * - Login/Register buttons for guests
 * - User menu + Logout for logged-in users
 * - Admin Dashboard link for admins
 * - Responsive (collapses to hamburger on mobile)
 * - Scrolled state (changes style when scrolled)
 */

import { Link, NavLink, useNavigate } from 'react-router-dom'
// Link = basic navigation (no active styling)
// NavLink = like Link but adds 'active' class to the current page link
// useNavigate = hook to navigate programmatically (e.g., after logout)

import { useAuth } from '../context/AuthContext'
import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import Logo from './Logo'


function Navbar() {
  const { isAuthenticated, isAdmin, user, logout } = useAuth()
  const navigate = useNavigate()

  // Track if the page has been scrolled (for navbar styling)
  const [scrolled, setScrolled] = useState(false)

  // Add scroll listener when component mounts
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)

    // Cleanup: remove listener when component unmounts
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])  // [] = run once on mount

  // Handle logout button click
  const handleLogout = () => {
    logout()
    toast.success('Logged out successfully!')
    navigate('/')  // Redirect to home after logout
  }

  return (
    // navbar-expand-lg = collapse below large screens
    // scrolled changes background from transparent to white
    <nav
      className={`navbar navbar-expand-lg py-3 ${scrolled ? 'navbar-scrolled' : 'navbar-top'}`}
      style={{
        background: scrolled ? 'rgba(255,255,255,0.98)' : 'white',
        boxShadow: scrolled ? '0 2px 20px rgba(0,0,0,0.08)' : '0 1px 0 #eee',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        transition: 'all 0.3s ease',
      }}
    >
      <div className="container">

        {/* ── Brand / Logo ── */}
<Link className="navbar-brand d-flex align-items-center gap-2" to="/">
  
  {/* Book icon (Bootstrap Icon) */}
   <Logo />

</Link>

        {/* ── Mobile Hamburger Button ── */}
        {/* data-bs-toggle and data-bs-target are Bootstrap attributes
            They toggle the collapse menu on mobile */}
        <button
          className="navbar-toggler border-0"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-controls="navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* ── Collapsible Menu ── */}
        <div className="collapse navbar-collapse" id="navbarContent">

          {/* ── Navigation Links (Center) ── */}
          {/* ms-auto pushes this to the right, me-auto centers it */}
          <ul className="navbar-nav mx-auto gap-1">

            <li className="nav-item">
              {/* NavLink adds 'active' class to the current page's link */}
              <NavLink className="nav-link px-3" to="/"
                style={({ isActive }) => ({
                  color: isActive ? '#e63946' : '#333',
                  fontWeight: isActive ? 600 : 400,
                })}>
                Home
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/about"
                style={({ isActive }) => ({
                  color: isActive ? '#e63946' : '#333',
                  fontWeight: isActive ? 600 : 400,
                })}>
                About
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/books"
                style={({ isActive }) => ({
                  color: isActive ? '#e63946' : '#333',
                  fontWeight: isActive ? 600 : 400,
                })}>
                Collection
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link px-3" to="/contact"
                style={({ isActive }) => ({
                  color: isActive ? '#e63946' : '#333',
                  fontWeight: isActive ? 600 : 400,
                })}>
                Contact
              </NavLink>
            </li>

          </ul>

          {/* ── Auth Buttons (Right side) ── */}
          <div className="d-flex align-items-center gap-2">

            {isAuthenticated ? (
              // ── Logged In: Show user menu ──
              <>
                {isAdmin && (
                  // Admin dashboard link (only for admins)
                  <Link
                    to="/admin"
                    className="btn btn-sm"
                    style={{
                      background: '#1a1a2e',
                      color: 'white',
                      borderRadius: '20px',
                      padding: '6px 16px',
                      fontSize: '0.85rem',
                    }}
                  >
                    ⚙ Dashboard
                  </Link>
                )}

                {/* User's name */}
                <span style={{ color: '#666', fontSize: '0.9rem' }}>
                  Hi, <strong>{user?.first_name || user?.username}</strong>
                </span>

                {/* Logout button */}
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-outline-danger"
                  style={{ borderRadius: '20px', padding: '6px 16px' }}
                >
                  Logout
                </button>
              </>
            ) : (
              // ── Not Logged In: Show Login/Register buttons ──
              <>
                <Link
                  to="/login"
                  className="nav-link"
                  style={{ color: '#333', fontSize: '0.95rem' }}
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="btn"
                  style={{
                    background: '#1a1a2e',
                    color: 'white',
                    borderRadius: '20px',
                    padding: '8px 22px',
                    fontSize: '0.9rem',
                  }}
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>

        </div>
      </div>
    </nav>
  )
}

export default Navbar