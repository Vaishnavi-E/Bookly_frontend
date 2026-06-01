/**
 * pages/BookDetail.jsx
 * ====================
 * Shows complete details for a single book.
 * URL: /books/:id
 */

import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
// useParams() gives us the :id from the URL
// e.g., /books/5 → useParams() = { id: '5' }

import bookService from '../services/bookService'


function BookDetail() {
  const { id } = useParams()    // Get book ID from URL
  const [book, setBook] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchBook()
  }, [id])   // Re-fetch if the ID changes (e.g., clicking another book)

  const fetchBook = async () => {
    try {
      setLoading(true)
      const data = await bookService.getBookById(id)
      setBook(data)
    } catch (err) {
      setError('Book not found.')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" style={{ color: '#e63946' }} role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    )
  }

  if (error || !book) {
    return (
      <div className="container py-5 text-center">
        <h3>📚 Book Not Found</h3>
        <Link to="/books" className="btn btn-outline-danger mt-3">Browse All Books</Link>
      </div>
    )
  }

  const coverUrl = book.cover_image_url || `https://via.placeholder.com/300x420/1a1a2e/ffffff?text=No+Cover`

  return (
    <div style={{ background: '#fafafa', minHeight: '100vh', padding: '50px 0' }}>
      <div className="container">

        {/* Breadcrumb */}
        <nav style={{ fontSize: '0.85rem', marginBottom: '2rem' }}>
          <Link to="/" style={{ color: '#999', textDecoration: 'none' }}>Home</Link>
          <span style={{ color: '#ccc', margin: '0 8px' }}>›</span>
          <Link to="/books" style={{ color: '#999', textDecoration: 'none' }}>Books</Link>
          <span style={{ color: '#ccc', margin: '0 8px' }}>›</span>
          <span style={{ color: '#333' }}>{book.title}</span>
        </nav>

        <div className="row g-5">

          {/* ── Left: Book Cover ── */}
          <div className="col-md-4 text-center">
            <img
              src={coverUrl}
              alt={book.title}
              style={{
                width: '100%', maxWidth: '300px',
                borderRadius: '12px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.15)',
              }}
              onError={e => e.target.src = 'https://via.placeholder.com/300x420/1a1a2e/fff?text=No+Cover'}
            />
          </div>

          {/* ── Right: Book Details ── */}
          <div className="col-md-8">

            {/* Category badge */}
            {book.category_detail && (
              <span style={{
                background: '#fff5f5', color: '#e63946',
                padding: '4px 12px', borderRadius: '20px',
                fontSize: '0.8rem', fontWeight: 600,
              }}>
                {book.category_detail.name}
              </span>
            )}

            {/* Title */}
            <h1 style={{
              fontWeight: 800, fontSize: '2.2rem',
              color: '#1a1a2e', marginTop: '1rem', lineHeight: 1.2,
            }}>
              {book.title}
            </h1>

            {/* Author */}
            {book.author_detail && (
              <p style={{ color: '#666', fontSize: '1rem', marginTop: '8px' }}>
                by <strong style={{ color: '#333' }}>{book.author_detail.name}</strong>
              </p>
            )}

            {/* Rating */}
            {book.rating > 0 && (
              <div style={{ marginTop: '1rem' }}>
                <span style={{ color: '#f4a261', fontSize: '1.3rem' }}>
                  {'★'.repeat(Math.round(book.rating))}
                  {'☆'.repeat(5 - Math.round(book.rating))}
                </span>
                <span style={{ color: '#999', fontSize: '0.9rem', marginLeft: '8px' }}>
                  {book.rating} / 5.0
                </span>
              </div>
            )}

            {/* Price */}
            <div style={{ marginTop: '1.5rem' }}>
              <span style={{ fontSize: '2rem', fontWeight: 800, color: '#1a1a2e' }}>
                ${parseFloat(book.price).toFixed(2)}
              </span>
              {book.stock > 0 ? (
                <span style={{ background: '#e8f5e9', color: '#2e7d32', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, marginLeft: '12px' }}>
                  In Stock ({book.stock})
                </span>
              ) : (
                <span style={{ background: '#ffebee', color: '#c62828', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600, marginLeft: '12px' }}>
                  Out of Stock
                </span>
              )}
            </div>

            {/* ISBN */}
            {book.isbn && (
              <p style={{ color: '#999', fontSize: '0.85rem', marginTop: '8px' }}>
                ISBN: {book.isbn}
              </p>
            )}

            {/* Description */}
            {book.description && (
              <div style={{ marginTop: '1.5rem' }}>
                <h5 style={{ fontWeight: 700, color: '#1a1a2e' }}>About This Book</h5>
                <p style={{ color: '#555', lineHeight: 1.8, fontSize: '0.95rem' }}>
                  {book.description}
                </p>
              </div>
            )}

            {/* Buttons */}
            <div className="d-flex gap-3 mt-4 flex-wrap">
              <button
                className="btn px-5 py-2"
                style={{ background: '#e63946', color: 'white', borderRadius: '8px', fontWeight: 600 }}
                disabled={book.stock === 0}
              >
                Add to Cart
              </button>
              <Link
                to="/books"
                className="btn btn-outline-secondary px-4 py-2"
                style={{ borderRadius: '8px' }}
              >
                ← Back to Books
              </Link>
            </div>

          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetail
