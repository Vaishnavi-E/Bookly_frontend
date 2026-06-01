import { Link } from 'react-router-dom'

function Logo() {
  return (
    <Link to="/" className="d-flex align-items-center gap-2 text-decoration-none">
      <i
        className="bi bi-book-half"
        style={{ fontSize: '1.6rem', color: '#e63946' }}
      ></i>

      <span
        style={{
          fontWeight: 800,
          fontSize: '1.4rem',
          color: '#1a1a2e',
        }}
      >
        Bookly
      </span>
    </Link>
  )
}

export default Logo