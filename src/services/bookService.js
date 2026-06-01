/**
 * services/bookService.js
 * =======================
 * All book-related API calls.
 * Connects to Django's /api/books/ and /api/authors/ endpoints.
 */

import axios from 'axios'

const API_URL = 'http://127.0.0.1:8000/api'

// ── Helper: Get auth header ──
// Creates the Authorization header needed for protected endpoints
const getAuthHeader = () => {
  const token = localStorage.getItem('access_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}


/**
 * getAllBooks(params)
 * ------------------
 * Gets a list of books with optional filtering/searching.
 *
 * params examples:
 *   { search: 'harry' }           → search by title/author
 *   { category: 3 }               → filter by category ID
 *   { ordering: 'price' }         → sort by price
 *   { is_featured: true }         → only featured books
 *   { page: 2 }                   → pagination
 */
const getAllBooks = async (params = {}) => {
  // axios.get(url, { params }) adds query parameters to the URL
  // Example: /api/books/?search=harry&category=3
  const response = await axios.get(`${API_URL}/books/`, { params })
  return response.data
}


/**
 * getBookById(id)
 * ---------------
 * Gets a single book's complete details.
 * Returns: full book object with nested author and category
 */
const getBookById = async (id) => {
  const response = await axios.get(`${API_URL}/books/${id}/`)
  return response.data
}


/**
 * getFeaturedBooks()
 * ------------------
 * Gets books marked as "featured" for the home page.
 */
const getFeaturedBooks = async () => {
  const response = await axios.get(`${API_URL}/books/featured/`)
  return response.data
}


/**
 * getBestsellers()
 * ----------------
 * Gets bestselling books.
 */
const getBestsellers = async () => {
  const response = await axios.get(`${API_URL}/books/bestsellers/`)
  return response.data
}


/**
 * createBook(formData)
 * --------------------
 * Creates a new book. Admin only.
 * Uses FormData because we need to upload a file (cover image).
 *
 * FormData vs JSON:
 * - JSON can only send text data
 * - FormData can send files + text (multipart/form-data)
 */
const createBook = async (formData) => {
  const response = await axios.post(`${API_URL}/books/`, formData, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'multipart/form-data',  // Required for file uploads
    }
  })
  return response.data
}


/**
 * updateBook(id, formData)
 * ------------------------
 * Updates an existing book. Admin only.
 * Uses PATCH (partial update) instead of PUT (full replacement).
 */
const updateBook = async (id, formData) => {
  const response = await axios.patch(`${API_URL}/books/${id}/`, formData, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'multipart/form-data',
    }
  })
  return response.data
}


/**
 * deleteBook(id)
 * --------------
 * Deletes a book. Admin only.
 * Returns nothing (204 No Content).
 */
const deleteBook = async (id) => {
  await axios.delete(`${API_URL}/books/${id}/`, {
    headers: getAuthHeader()
  })
}


/**
 * getAllAuthors()
 * ---------------
 * Gets all authors for dropdowns in the book form.
 */
const getAllAuthors = async () => {
  const response = await axios.get(`${API_URL}/authors/`)
  return response.data
}


/**
 * createAuthor(authorData)
 * -------------------------
 * Creates a new author. Admin only.
 */
const createAuthor = async (formData) => {
  const response = await axios.post(`${API_URL}/authors/`, formData, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'multipart/form-data',
    }
  })
  return response.data
}


const bookService = {
  getAllBooks,
  getBookById,
  getFeaturedBooks,
  getBestsellers,
  createBook,
  updateBook,
  deleteBook,
  getAllAuthors,
  createAuthor,
}

export default bookService