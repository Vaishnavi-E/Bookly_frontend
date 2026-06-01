/**
 * services/categoryService.js
 * ===========================
 * Category-related API calls.
 */

/*import axios from 'axios'

const API_URL = 'http://localhost:8000/api'

const getAuthHeader = () => {
  const token = localStorage.getItem('access_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/** Get all categories */
/*const getAllCategories = async () => {
  const response = await axios.get(`${API_URL}/categories/`)
  return response.data
}

/** Create a new category (admin only) */
/*const createCategory = async (data) => {
  const response = await axios.post(`${API_URL}/categories/`, data, {
    headers: getAuthHeader()
  })
  return response.data
}

/** Update category (admin only) */
/*const updateCategory = async (id, data) => {
  const response = await axios.patch(`${API_URL}/categories/${id}/`, data, {
    headers: getAuthHeader()
  })
  return response.data
}

/** Delete category (admin only) */
/*const deleteCategory = async (id) => {
  await axios.delete(`${API_URL}/categories/${id}/`, {
    headers: getAuthHeader()
  })
}

const categoryService = { getAllCategories, createCategory, updateCategory, deleteCategory }
export default categoryService*/

/**
 * services/categoryService.js
 * ============================
 * All category-related API calls.
 * Connects to Django's /api/categories/ endpoint.
 */

import axios from 'axios'

const API_URL = 'http://127.0.0.1:8000/api'

// ── Helper: Get auth header ──
const getAuthHeader = () => {
  const token = localStorage.getItem('access_token')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

/**
 * getAllCategories()
 * -----------------
 * Gets all book categories.
 * Returns: [{ id, name, description, created_at }, ...]
 */
const getAllCategories = async () => {
  const response = await axios.get(`${API_URL}/categories/`)
  return response.data
}

/**
 * getCategoryById(id)
 * -------------------
 * Gets a single category's details.
 */
const getCategoryById = async (id) => {
  const response = await axios.get(`${API_URL}/categories/${id}/`)
  return response.data
}

/**
 * createCategory(data)
 * --------------------
 * Creates a new category. Admin only.
 * data = { name, description }
 */
const createCategory = async (data) => {
  const response = await axios.post(`${API_URL}/categories/`, data, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'application/json',
    }
  })
  return response.data
}

/**
 * updateCategory(id, data)
 * ------------------------
 * Updates an existing category. Admin only.
 */
const updateCategory = async (id, data) => {
  const response = await axios.patch(`${API_URL}/categories/${id}/`, data, {
    headers: {
      ...getAuthHeader(),
      'Content-Type': 'application/json',
    }
  })
  return response.data
}

/**
 * deleteCategory(id)
 * ------------------
 * Deletes a category. Admin only.
 */
const deleteCategory = async (id) => {
  await axios.delete(`${API_URL}/categories/${id}/`, {
    headers: getAuthHeader()
  })
}

const categoryService = {
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
}

export default categoryService