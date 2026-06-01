/**
 * pages/Books.jsx
 * ===============
 * The main book listing page.
 *
 * Features:
 * - Search bar
 * - Category sidebar filter
 * - Sort by price/rating/title
 * - Book grid
 * - Reads URL params (so hero search redirects here)
 */

import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'

// useSearchParams lets us read and set URL query parameters
// e.g., /books?search=harry&category=3

import BookCard from '../components/BookCard'
import bookService from '../services/bookService'
import categoryService from '../services/categoryService'
import Logo from '../components/Logo'

function Books() {
  // useSearchParams reads the URL query parameters
  // searchParams.get('search') returns 'harry' from ?search=harry
  const [searchParams, setSearchParams] = useSearchParams()

  // State variables
  const [books, setBooks] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)

  // Search/filter/sort state — initialized from URL params
  const [search, setSearch] = useState(searchParams.get('search') || '')
  const initialCategory = searchParams.get('category') || ''

const [selectedCategory, setSelectedCategory] = useState(initialCategory)
  const [sortBy, setSortBy] = useState('newest')
  const [totalCount, setTotalCount] = useState(0)

  // Fetch books when filters change
  // The dependency array [search, selectedCategory, sortBy] means:
  // "Run this effect again whenever any of these values change"
  useEffect(() => {
    fetchBooks()
  }, [search, selectedCategory, sortBy])

  // Fetch categories once on mount
  useEffect(() => {
    fetchCategories()
  }, [])

  useEffect(() => {
  setSelectedCategory(searchParams.get('category') || '')
  setSearch(searchParams.get('search') || '')
}, [searchParams])

  const fetchBooks = async () => {
    setLoading(true)
    try {
      // Build the params object for the API call
      const params = {}

      if (search) params.search = search
      if (selectedCategory) params.category = selectedCategory

      // Map sort option to Django API ordering parameter
      const orderingMap = {
        'newest': '-created_at',   // - prefix = descending
        'oldest': 'created_at',
        'price_low': 'price',
        'price_high': '-price',
        'rating': '-rating',
        'title': 'title',
      }
      params.ordering = orderingMap[sortBy] || '-created_at'

      const data = await bookService.getAllBooks(params)

      // API might return paginated: { count, results } or plain array
      if (data.results) {
        setBooks(data.results)
        setTotalCount(data.count)
      } else {
        setBooks(data)
        setTotalCount(data.length)
      }
    } catch (error) {
      console.error('Error fetching books:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const data = await categoryService.getAllCategories()
      setCategories(data.results || data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  // Handle search form submission
  const handleSearch = (e) => {
    e.preventDefault()
    // Update the URL to reflect the search
    setSearchParams({ search, category: selectedCategory })
    fetchBooks()
  }

  // Handle category filter click
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId)
    setSearchParams({ search, category: categoryId })
  }

  return (
    <div style={{ background: '#fafafa', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container">

        {/* Page Header */}
        <div className="mb-4">
          <h1 style={{ fontWeight: 800, color: '#1a1a2e', fontSize: '2rem' }}>
            All Books
          </h1>
          <p style={{ color: '#666' }}>
            {totalCount > 0 ? `${totalCount} books found` : 'Browse our collection'}
            {search && ` for "${search}"`}
          </p>
        </div>

        <div className="row g-4">

          {/* ── LEFT SIDEBAR: Filters ── */}
          <div className="col-lg-3">
            <div style={{ background: 'white', borderRadius: '12px', padding: '1.5rem', boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}>

              {/* Search Box */}
              <h6 style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: '1rem' }}>Search</h6>
              <form onSubmit={handleSearch}>
                <div className="d-flex gap-2">
                  <input
                    type="text"
                    className="form-control form-control-sm"
                    placeholder="Search books..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    style={{ borderRadius: '8px' }}
                  />
                  <button type="submit" className="btn btn-sm"
                    style={{ background: '#e63946', color: 'white', borderRadius: '8px', padding: '0 12px' }}>
                    🔍
                  </button>
                </div>
              </form>

              {/* Category Filter */}
              <h6 style={{ fontWeight: 700, color: '#1a1a2e', margin: '1.5rem 0 1rem' }}>Categories</h6>

              {/* "All" option */}
              <div
                onClick={() => handleCategoryChange('')}
                className="d-flex justify-content-between align-items-center py-2 px-2"
                style={{
                  cursor: 'pointer',
                  borderRadius: '8px',
                  background: selectedCategory === '' ? '#fff5f5' : 'transparent',
                  color: selectedCategory === '' ? '#e63946' : '#444',
                  fontWeight: selectedCategory === '' ? 600 : 400,
                  fontSize: '0.9rem',
                  marginBottom: '2px',
                }}
              >
                <span>All Categories</span>
              </div>

              {/* Category items */}
              {categories.map(cat => (
                <div
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className="d-flex justify-content-between align-items-center py-2 px-2"
                  style={{
                    cursor: 'pointer',
                    borderRadius: '8px',
                    background: selectedCategory === String(cat.id) ? '#fff5f5' : 'transparent',
                    color: selectedCategory === String(cat.id) ? '#e63946' : '#444',
                    fontWeight: selectedCategory === String(cat.id) ? 600 : 400,
                    fontSize: '0.9rem',
                    marginBottom: '2px',
                    transition: 'all 0.2s',
                  }}
                >
                  <span>{cat.name}</span>
                </div>
              ))}

              {/* Sort By */}
              <h6 style={{ fontWeight: 700, color: '#1a1a2e', margin: '1.5rem 0 1rem' }}>Sort By</h6>
              <select
                className="form-select form-select-sm"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{ borderRadius: '8px', fontSize: '0.9rem' }}
              >
                <option value="newest">Newest First</option>
                <option value="oldest">Oldest First</option>
                <option value="price_low">Price: Low to High</option>
                <option value="price_high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
                <option value="title">Title A-Z</option>
              </select>

            </div>
          </div>

          {/* ── RIGHT: Book Grid ── */}
          <div className="col-lg-9">
            {loading ? (
              // Loading skeleton grid
              <div className="row g-3">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="col-6 col-md-4">
                    <div className="placeholder-glow">
                      <div className="placeholder rounded" style={{ height: '260px', width: '100%', background: '#e8e8e8' }}></div>
                      <div className="placeholder col-7 mt-2 rounded"></div>
                      <div className="placeholder col-4 mt-1 rounded"></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : books.length > 0 ? (
              <div className="row g-3">
                {books.map(book => (
                  <div key={book.id} className="col-6 col-md-4">
                    <BookCard book={book} />
                  </div>
                ))}
              </div>
            ) : (
              // Empty state
              <div className="text-center py-5">
                 <div className="d-flex justify-content-center mb-3">
                   <div style={{ transform: 'scale(2.2)' }}>
                     <Logo />
                   </div>
                 </div>
                <h4 style={{ color: '#1a1a2e', fontWeight: 700 }}>No books found</h4>
                <p style={{ color: '#666' }}>
                  {search ? `No results for "${search}". Try a different keyword.` : 'No books in this category yet.'}
                </p>
                {search && (
                  <button
                    onClick={() => { setSearch(''); setSelectedCategory('') }}
                    className="btn btn-outline-danger"
                    style={{ borderRadius: '8px' }}
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default Books
