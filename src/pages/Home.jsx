/**
 * pages/Home.jsx
 * ==============
 * The landing page of Bookly.
 *
 * Sections:
 * 1. Hero — headline, search box, illustration
 * 2. Featured Books — 4 book cards
 * 3. Bestseller Banner — dark promotional section
 * 4. Popular Books — filterable grid of books
 * 5. Best Authors — author cards
 */

import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import BookCard from '../components/BookCard'
import bookService from '../services/bookService'
import categoryService from '../services/categoryService'


function Home() {
  // ── State Variables ──
  const [featuredBooks, setFeaturedBooks] = useState([])     // Books for "Featured" section
  const [popularBooks, setPopularBooks] = useState([])       // Books for "Popular" section
  const [bestseller, setBestseller] = useState(null)         // Single bestseller for banner
  const [authors, setAuthors] = useState([])                  // Authors list
  const [categories, setCategories] = useState([])            // Category tabs
  const [activeCategory, setActiveCategory] = useState('All') // Selected category tab
  const [searchQuery, setSearchQuery] = useState('')          // Hero search input
  const [loading, setLoading] = useState(true)                // Loading state

  const navigate = useNavigate()

  // ── Fetch Data on Mount ──
  // useEffect with [] runs ONCE when the component first renders
  useEffect(() => {
    fetchHomeData()
  }, [])
const fetchHomeData = async () => {
  try {
    setLoading(true)

    const [booksData, authorsData, categoriesData] = await Promise.all([
      bookService.getAllBooks(),
      bookService.getAllAuthors(),
      categoryService.getAllCategories(),
    ])

    // DEBUG LOGS
    console.log("booksData =", booksData)
    console.log("authorsData =", authorsData)
    console.log("categoriesData =", categoriesData)

    const allBooks = booksData.results || booksData

    console.log("allBooks =", allBooks)

    const featured = allBooks.filter(book => book.is_featured).slice(0, 4)

    console.log("featured =", featured)

    setFeaturedBooks(featured.length > 0 ? featured : allBooks.slice(0, 4))
    setPopularBooks(allBooks)

    const topBook = [...allBooks].sort((a, b) => b.rating - a.rating)[0]
    setBestseller(topBook)

    setAuthors(authorsData.results || authorsData)
    setCategories(categoriesData.results || categoriesData)

  } catch (error) {
    console.error("Error fetching home data:", error)
  } finally {
    setLoading(false)
  }
}

  // ── Handle Search ──
  const handleSearch = (e) => {
    e.preventDefault()  // Prevent form from refreshing the page
    if (searchQuery.trim()) {
      // Navigate to /books page with search query in URL
      navigate(`/books?search=${encodeURIComponent(searchQuery)}`)
    }
  }

  // ── Filter books by active category tab ──
  const filteredPopular = activeCategory === 'All'
    ? popularBooks
    : popularBooks.filter(book =>
        book.category_detail?.name === activeCategory
      )

  // ─────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────
  return (
    <div>

      {/* ═══════════════════════════════
          SECTION 1: HERO
          ═══════════════════════════════ */}
      <section style={{ background: 'white', padding: '60px 0 80px' }}>
        <div className="container-fluid px-5">
          <div className="row align-items-center">

            {/* Left: Text + Search */}
            <div className="col-lg-6">

              {/* Main Headline */}
              <h1 style={{
                fontSize: 'clamp(2rem, 4vw, 3.2rem)',  // Responsive font size
                fontWeight: 800,
                color: '#1a1a2e',
                lineHeight: 1.2,
                marginBottom: '1.5rem',
              }}>
                Expand Knowledge<br />
                <span style={{ color: '#1a1a2e' }}>By Reading Books</span>
              </h1>

              <p style={{ color: '#666', fontSize: '1rem', lineHeight: 1.7, maxWidth: '420px' }}>
                Reading is the process of taking in the sense of letters and symbols.
                Discover the best books for educators, researchers, and curious minds.
              </p>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="d-flex gap-2 mt-4" style={{ maxWidth: '450px' }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search books, authors..."
                  value={searchQuery}
                  // onChange updates the searchQuery state on every keystroke
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    borderRadius: '8px',
                    border: '2px solid #eee',
                    padding: '12px 16px',
                  }}
                />
                <button
                  type="submit"
                  className="btn px-4"
                  style={{ background: '#1a1a2e', color: 'white', borderRadius: '8px', whiteSpace: 'nowrap' }}
                >
                  Search
                </button>
              </form>

            </div>

            {/* Right: Hero Image */}
            <div className="col-lg-6 mt-4 mt-lg-0">
              <div style={{ position: 'relative' }}>

                {/* Dark background shape */}
                <div style={{
                  position: 'absolute',
                  right: 0, top: 0,
                  width: '75%', height: '100%',
                  background: '#1a1a2e',
                  borderRadius: '20px',
                  zIndex: 0,
                }} />

              <img   src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1200&q=80"   alt="Book Library"   style={{     position: 'relative',     zIndex: 1,     width: '75%',     borderRadius: '25px',     display: 'block',     margin: '20px auto',     objectFit: 'cover',     height: '400px',     boxShadow: '0 10px 30px rgba(0,0,0,0.2)'   }} />
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* ═══════════════════════════════
          SECTION 2: FEATURED BOOKS
          ═══════════════════════════════ */}
      <section style={{ padding: '60px 0', background: '#fafafa' }}>
        <div className="container-fluid px-5">

          {/* Section Header */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h2 style={{ fontWeight: 700, fontSize: '1.8rem', color: '#1a1a2e' }}>
              Featured Books
            </h2>
            <a href="/books" style={{ color: '#e63946', textDecoration: 'none', fontWeight: 600 }}>
              View All Books →
            </a>
          </div>

          {/* Book Cards Grid */}

          

         <div style={{background:"yellow",padding:"20px"}}>
            Featured Count: {featuredBooks.length}
        </div>
          {loading ? (
            // Loading skeleton
            <div className="row g-3">
              {[1,2,3,4].map(i => (
                <div key={i} className="col-6 col-md-3">
                  <div className="placeholder-glow">
                    <div className="placeholder rounded" style={{ height: '280px', width: '100%', background: '#e8e8e8' }}></div>
                    <div className="placeholder col-8 mt-2 rounded"></div>
                    <div className="placeholder col-5 mt-1 rounded"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="row g-3">
              {/* .map() loops through the featuredBooks array
                  For each book, renders a BookCard component */}
            {featuredBooks.map(book => (
            <div key={book.id} className="col-6 col-md-3">
            <div style={{
            border:'1px solid black',
            padding:'20px',
            background:'white'
         }}>
      <h3>{book.title}</h3>
      <p>{book.author_detail?.name}</p>
      <p>{book.price}</p>
    </div>
  </div>
))}

              {/* If no books yet, show placeholder message */}
              {featuredBooks.length === 0 && (
                <div className="col-12 text-center py-5 text-muted">
                  <p>No books yet. Add some from the admin panel!</p>
                </div>
              )}
            </div>
          )}

        </div>
      </section>


      {/* ═══════════════════════════════
          SECTION 3: BESTSELLER BANNER
          ═══════════════════════════════ */}
      {bestseller && (
        <section style={{ background: '#1a1a2e', padding: '60px 0' }}>
          <div className="container-fluid px-5">
            <div className="row align-items-center">

              {/* Book Cover */}
              <div className="col-md-4 text-center mb-4 mb-md-0">
                <img
                  src={bestseller.cover_image_url || 'https://via.placeholder.com/200x280/e63946/white?text=Book'}
                  alt={bestseller.title}
                  style={{
                    width: '180px',
                    height: '250px',
                    objectFit: 'cover',
                    borderRadius: '12px',
                    boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                  }}
                />
              </div>

              {/* Book Info */}
              <div className="col-md-8" style={{ color: 'white' }}>
                <p style={{ color: '#e63946', fontWeight: 600, marginBottom: '8px' }}>
                  ⭐ Best Selling Book Of The Month
                </p>
                <h2 style={{ fontWeight: 800, fontSize: '2rem', lineHeight: 1.2 }}>
                  {bestseller.title}
                </h2>
                <p style={{ color: '#aaa', marginTop: '8px' }}>
                  by {bestseller.author_detail?.name}
                </p>

                {/* Star rating */}
                <div style={{ color: '#f4a261', fontSize: '1.3rem', margin: '12px 0' }}>
                  {'★'.repeat(Math.round(bestseller.rating))}
                </div>

                <p style={{ fontSize: '1.6rem', fontWeight: 700 }}>
                  ${parseFloat(bestseller.price).toFixed(2)}
                </p>

                <a
                  href={`/books/${bestseller.id}`}
                  className="btn"
                  style={{
                    background: '#e63946', color: 'white',
                    borderRadius: '8px', padding: '10px 28px',
                    fontWeight: 600,
                  }}
                >
                  Buy Now
                </a>
              </div>

            </div>
          </div>
        </section>
      )}


      {/* ═══════════════════════════════
          SECTION 4: POPULAR BOOKS
          ═══════════════════════════════ */}
      <section style={{ padding: '60px 0', background: 'white' }}>
        <div className="container-fluid px-5">

          <h2 style={{ fontWeight: 700, fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '1.5rem' }}>
            Popular Books
          </h2>

          {/* Category Filter Tabs */}
          <div className="d-flex gap-2 flex-wrap mb-4">
            {/* "All" tab */}
            <button
              onClick={() => setActiveCategory('All')}
              className="btn btn-sm"
              style={{
                borderRadius: '20px',
                background: activeCategory === 'All' ? '#e63946' : 'transparent',
                color: activeCategory === 'All' ? 'white' : '#666',
                border: activeCategory === 'All' ? 'none' : '1px solid #ddd',
                fontWeight: 600,
              }}
            >
              All
            </button>

            {/* Category tabs — generated from the categories list */}
            {categories.slice(0, 6).map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.name)}
                className="btn btn-sm"
                style={{
                  borderRadius: '20px',
                  background: activeCategory === cat.name ? '#e63946' : 'transparent',
                  color: activeCategory === cat.name ? 'white' : '#666',
                  border: activeCategory === cat.name ? 'none' : '1px solid #ddd',
                }}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Popular Books Grid */}
          <div className="row g-3">
            {filteredPopular.slice(0, 8).map(book => (
              <div key={book.id} className="col-6 col-md-3">
                <BookCard book={book} />
              </div>
            ))}
          </div>

          {/* Load More Button */}
          {filteredPopular.length > 8 && (
            <div className="text-center mt-4">
              <a
                href="/books"
                className="btn px-5 py-2"
                style={{
                  background: '#e63946', color: 'white',
                  borderRadius: '8px', fontWeight: 600,
                }}
              >
                Load More
              </a>
            </div>
          )}

        </div>
      </section>


      {/* ═══════════════════════════════
          SECTION 5: BEST AUTHORS
          ═══════════════════════════════ */}
      {authors.length > 0 && (
        <section style={{ padding: '60px 0', background: '#fafafa' }}>
         <div className="container-fluid px-5">
            <h2 style={{ fontWeight: 700, fontSize: '1.8rem', color: '#1a1a2e', marginBottom: '2rem' }}>
              Best Author Of The Month
            </h2>

            <div className="row g-3">
              {authors.slice(0, 4).map(author => (
                <div key={author.id} className="col-6 col-md-3">
                  <div className="text-center p-4" style={{
                    background: 'white',
                    borderRadius: '12px',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
                  }}>
                    {/* Author Photo */}
                    <img
                      src={author.photo || `https://ui-avatars.com/api/?name=${encodeURIComponent(author.name)}&size=100&background=1a1a2e&color=fff`}
                      alt={author.name}
                      style={{
                        width: '80px', height: '80px',
                        borderRadius: '50%', objectFit: 'cover',
                        marginBottom: '1rem',
                      }}
                    />
                    <h6 style={{ fontWeight: 700, color: '#1a1a2e', marginBottom: '4px' }}>
                      {author.name}
                    </h6>
                    <p style={{ fontSize: '0.8rem', color: '#999', margin: 0 }}>
                      {author.bio?.slice(0, 50)}...
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  )
}

export default Home