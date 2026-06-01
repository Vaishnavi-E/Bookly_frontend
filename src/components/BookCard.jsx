/**
 * components/BookCard.jsx
 * =======================
 * A reusable card component for displaying a single book.
 * Used in: Home page, Books page, Admin pages.
 *
 * Props:
 * - book: the book object from the API
 * - showActions: (optional) show admin edit/delete buttons
 * - onDelete: (optional) callback function when delete is clicked
 */

import { Link } from 'react-router-dom'

// ── Star Rating Component ──
// Renders filled/empty stars based on rating number
function StarRating({ rating }) {

  const safeRating = Math.min(5, Math.max(0, Number(rating)))

  const fullStars = Math.floor(safeRating)
  const hasHalf = safeRating % 1 >= 0.5
  const emptyStars = 5 - fullStars - (hasHalf ? 1 : 0)

  return (
    <span style={{ fontSize: '0.8rem', color: '#f4a261' }}>
      {'★'.repeat(fullStars)}
      {hasHalf && '½'}
      {'☆'.repeat(emptyStars)}
      <span style={{ color: '#999', marginLeft: '4px' }}>
        ({safeRating})
      </span>
    </span>
  )
}

function BookCard({ book, showActions = false, onDelete }) {
  // book prop contains all book data from the API
  // Destructure to make code cleaner:
  const {
    id,
    title,
    author_detail,    // Nested author object { id, name, ... }
    category_detail,  // Nested category object { id, name, ... }
    price,
    rating,
    cover_image_url,  // Full URL from the serializer
    is_bestseller,
  } = book

  // Fallback image if no cover is uploaded
  const coverUrl = cover_image_url || `https://via.placeholder.com/180x250/1a1a2e/ffffff?text=${encodeURIComponent(title?.substring(0, 10))}`

  return (
    <div className="book-card h-100" style={{
      background: 'white',
      borderRadius: '12px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
      transition: 'all 0.3s ease',
      border: '1px solid #f0f0f0',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)'
        e.currentTarget.style.boxShadow = '0 12px 30px rgba(0,0,0,0.12)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)'
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'
      }}
    >
      {/* ── Cover Image ── */}
      <div style={{ position: 'relative', paddingBottom: '140%', overflow: 'hidden' }}>
        <img
          src={coverUrl}
          alt={title}
          style={{
            position: 'absolute',
            top: 0, left: 0,
            width: '100%', height: '100%',
            objectFit: 'cover',
          }}
          // If image fails to load, show placeholder
          onError={e => {
            e.target.src = `https://via.placeholder.com/180x250/1a1a2e/ffffff?text=Book`
          }}
        />

        {/* Bestseller badge */}
        {is_bestseller && (
          <span style={{
            position: 'absolute', top: 10, right: 10,
            background: '#e63946', color: 'white',
            fontSize: '0.65rem', fontWeight: 700,
            padding: '3px 8px', borderRadius: '20px',
            textTransform: 'uppercase', letterSpacing: '0.5px',
          }}>
            Bestseller
          </span>
        )}
      </div>

      {/* ── Card Body ── */}
      <div className="p-3">

        {/* Category tag */}
        {category_detail && (
          <span style={{
            fontSize: '0.72rem', color: '#e63946',
            fontWeight: 600, textTransform: 'uppercase',
            letterSpacing: '0.5px',
          }}>
            {category_detail.name}
          </span>
        )}

        {/* Title */}
        <h6 className="mt-1 mb-1" style={{
          fontWeight: 700, fontSize: '0.95rem',
          color: '#1a1a2e', lineHeight: 1.3,
          display: '-webkit-box',
          WebkitLineClamp: 2,           // Limit to 2 lines
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }}>
          {title}
        </h6>

        {/* Author */}
        {author_detail && (
          <p style={{ fontSize: '0.8rem', color: '#666', margin: '2px 0' }}>
            by {author_detail.name}
          </p>
        )}

        {/* Star Rating */}
        {rating > 0 && (
          <div className="my-1">
            <StarRating rating={parseFloat(rating)} />
          </div>
        )}

        {/* Price + Button Row */}
        <div className="d-flex justify-content-between align-items-center mt-2">
          <span style={{
            fontWeight: 700, fontSize: '1rem', color: '#1a1a2e'
          }}>
            ${parseFloat(price).toFixed(2)}
          </span>

          {/* View Details Button */}
          <Link
            to={`/books/${id}`}
            className="btn btn-sm"
            style={{
              background: '#e63946', color: 'white',
              borderRadius: '20px', fontSize: '0.75rem',
              padding: '4px 14px', border: 'none',
            }}
          >
            View
          </Link>
        </div>

        {/* Admin Actions (shown only in admin panel) */}
        {showActions && (
          <div className="d-flex gap-2 mt-2">
            <Link
              to={`/admin/books/edit/${id}`}
              className="btn btn-sm btn-outline-primary flex-fill"
              style={{ fontSize: '0.75rem', borderRadius: '8px' }}
            >
              ✏ Edit
            </Link>
            <button
              onClick={() => onDelete && onDelete(id)}
              className="btn btn-sm btn-outline-danger flex-fill"
              style={{ fontSize: '0.75rem', borderRadius: '8px' }}
            >
              🗑 Delete
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default BookCard
