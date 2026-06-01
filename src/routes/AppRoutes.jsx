/**
 * routes/AppRoutes.jsx
 * ====================
 * Defines ALL pages and their URL paths.
 *
 * React Router DOM works like this:
 * - User visits /books → Books component renders
 * - User visits /books/5 → BookDetail component renders (id=5)
 * - User visits /login → Login component renders
 *
 * Route Structure:
 * / (root) → has Navbar and Footer (Layout)
 *   /           → Home page
 *   /books      → Books listing
 *   /books/:id  → Book detail
 *   /about      → About page
 *   /contact    → Contact page
 *   /login      → Login page
 *   /register   → Register page
 *   /admin/*    → Admin dashboard (protected)
 */

import { Routes, Route } from 'react-router-dom'

// ── Layout ──
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

// ── Public Pages ──
import Home from '../pages/Home'
import Books from '../pages/Books'
import BookDetail from '../pages/BookDetail'
import About from '../pages/About'
import Contact from '../pages/Contact'
import Login from '../pages/Login'
import Register from '../pages/Register'

// ── Admin Pages ──
import Dashboard from '../pages/admin/Dashboard'
import ManageBooks from '../pages/admin/ManageBooks'
import AddBook from '../pages/admin/AddBook'
import EditBook from '../pages/admin/EditBook'
import ManageCategories from '../pages/admin/ManageCategories'

// ── Protected Route wrapper ──
import ProtectedRoute from '../components/ProtectedRoute'


function AppRoutes() {
  return (
    // Routes = container for all Route definitions
    // Only the FIRST matching Route renders (like a switch statement)
    <Routes>

      {/* ── PUBLIC ROUTES (with Navbar + Footer) ── */}
      {/* These routes share the same layout (Navbar on top, Footer on bottom) */}

      {/* Home Page: http://localhost:5173/ */}
      <Route path="/" element={
        <>
          <Navbar />
          <Home />
          <Footer />
        </>
      } />

      {/* Books Listing Page: http://localhost:5173/books */}
      <Route path="/books" element={
        <>
          <Navbar />
          <Books />
          <Footer />
        </>
      } />

      {/* Book Detail Page: http://localhost:5173/books/1
          :id is a URL parameter — accessible via useParams() */}
      <Route path="/books/:id" element={
        <>
          <Navbar />
          <BookDetail />
          <Footer />
        </>
      } />

      {/* About Page */}
      <Route path="/about" element={
        <>
          <Navbar />
          <About />
          <Footer />
        </>
      } />

      {/* Contact Page */}
      <Route path="/contact" element={
        <>
          <Navbar />
          <Contact />
          <Footer />
        </>
      } />

      {/* Login Page (no footer needed) */}
      <Route path="/login" element={
        <>
          <Navbar />
          <Login />
        </>
      } />

      {/* Register Page */}
      <Route path="/register" element={
        <>
          <Navbar />
          <Register />
        </>
      } />


      {/* ── ADMIN ROUTES (Protected) ── */}
      {/* ProtectedRoute checks if user is logged in AND is admin
          If not, redirects to /login */}

      {/* Admin Dashboard: http://localhost:5173/admin */}
      <Route path="/admin" element={
        <ProtectedRoute adminOnly={true}>
          <Dashboard />
        </ProtectedRoute>
      } />

      {/* Manage Books */}
      <Route path="/admin/books" element={
        <ProtectedRoute adminOnly={true}>
          <ManageBooks />
        </ProtectedRoute>
      } />

      {/* Add New Book */}
      <Route path="/admin/books/add" element={
        <ProtectedRoute adminOnly={true}>
          <AddBook />
        </ProtectedRoute>
      } />

      {/* Edit Book: /admin/books/edit/5 */}
      <Route path="/admin/books/edit/:id" element={
        <ProtectedRoute adminOnly={true}>
          <EditBook />
        </ProtectedRoute>
      } />

      {/* Manage Categories */}
      <Route path="/admin/categories" element={
        <ProtectedRoute adminOnly={true}>
          <ManageCategories />
        </ProtectedRoute>
      } />

    </Routes>
  )
}

export default AppRoutes
