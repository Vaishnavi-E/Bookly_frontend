/**
 * components/Footer.jsx
 * =====================
 * The footer appears at the bottom of every public page.
 */

import { Link } from 'react-router-dom'
import Logo from './Logo'

function Footer() {
  return (
    <footer style={{ background: '#1a1a2e', color: '#ccc' }} className="pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row g-4">

          {/* Brand Column */}
          <div className="col-lg-4">
            <Logo />
           <p style={{ color: '#aaa', marginTop: '10px' }}>
              Your trusted destination for the best books across all genres.
              Explore, discover, and expand your knowledge.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-lg-2 col-md-4">
            <h6 style={{ color: 'white', fontWeight: 600, marginBottom: '1rem' }}>Quick Links</h6>
            <ul className="list-unstyled" style={{ fontSize: '0.9rem' }}>
              {[
                { to: '/', label: 'Home' },
                { to: '/books', label: 'Books' },
                { to: '/about', label: 'About Us' },
                { to: '/contact', label: 'Contact' },
              ].map(link => (
                <li key={link.to} className="mb-2">
                  <Link
                    to={link.to}
                    style={{ color: '#aaa', textDecoration: 'none' }}
                    onMouseEnter={e => e.target.style.color = '#e63946'}
                    onMouseLeave={e => e.target.style.color = '#aaa'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="col-lg-2 col-md-4">
            <h6 style={{ color: 'white', fontWeight: 600, marginBottom: '1rem' }}>Categories</h6>
            <ul className="list-unstyled" style={{ fontSize: '0.9rem' }}>
              {['Fiction', 'Non-Fiction', 'Science', 'Biography', 'History'].map(cat => (
                <li key={cat} className="mb-2">
                  <Link
                    to={`/books?category=${cat}`}
                    style={{ color: '#aaa', textDecoration: 'none' }}
                    onMouseEnter={e => e.target.style.color = '#e63946'}
                    onMouseLeave={e => e.target.style.color = '#aaa'}
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="col-lg-4 col-md-4">
            <h6 style={{ color: 'white', fontWeight: 600, marginBottom: '1rem' }}>Contact Us</h6>
            <div style={{ fontSize: '0.9rem', color: '#aaa' }}>
              <p className="mb-2">📍 2/231 Lakshmi street, Covai City</p>
              <p className="mb-2">📞 +91 96005 78007</p>
              <p className="mb-2">✉️ vaishnavie060705@gmail.com</p>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <hr style={{ borderColor: '#333', marginTop: '2rem' }} />
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
          <p style={{ fontSize: '0.85rem', color: '#666', margin: 0 }}>
            © 2026 Bookly. All rights reserved.
          </p>
          <p style={{ fontSize: '0.85rem', color: '#666', margin: 0 }}>
            Built with React + Django
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
