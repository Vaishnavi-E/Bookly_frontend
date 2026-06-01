/**
 * services/authService.js
 * =======================
 * All authentication-related API calls live here.
 * Components don't call Axios directly — they call these functions.
 *
 * Why separate services?
 * - Keeps components clean (no API logic in UI components)
 * - Easy to change the API URL in one place
 * - Easy to add error handling in one place
 */

import axios from 'axios'

// ── Base URL ──
// All API calls go to this Django backend URL
// When you deploy, change this to your production URL
const API_URL = 'http://localhost:8000/api/auth'


/**
 * register(userData)
 * ------------------
 * Creates a new user account.
 *
 * userData = { username, email, password, password2, first_name, last_name }
 * Returns: { id, username, email }
 */
const register = async (userData) => {
  // axios.post(url, data) makes a POST request
  // .data extracts the response body (JSON) from the Axios response object
  const response = await axios.post(`${API_URL}/register/`, userData)
  return response.data
}


/**
 * login(credentials)
 * ------------------
 * Authenticates the user and returns JWT tokens.
 *
 * credentials = { username, password }
 * Returns: { access: "...", refresh: "..." }
 */
const login = async (credentials) => {
  const response = await axios.post(`${API_URL}/login/`, credentials)
  return response.data  // { access, refresh }
}


/**
 * getProfile()
 * ------------
 * Gets the currently logged-in user's profile.
 * Requires a valid access token in localStorage.
 *
 * Returns: { id, username, email, first_name, last_name, is_staff }
 */
const getProfile = async () => {
  // Get the token from localStorage
  const token = localStorage.getItem('access_token')

  // Make GET request with Authorization header
  // Django checks this header to identify who's making the request
  const response = await axios.get(`${API_URL}/profile/`, {
    headers: {
      'Authorization': `Bearer ${token}`
      // Format: "Bearer eyJhbGciOiJIUzI1NiIs..."
    }
  })
  return response.data
}


/**
 * refreshToken()
 * --------------
 * Gets a new access token using the refresh token.
 * Called automatically when the access token expires.
 *
 * Returns: { access: "new_access_token" }
 */
const refreshToken = async () => {
  const refresh = localStorage.getItem('refresh_token')
  const response = await axios.post(`${API_URL}/token/refresh/`, { refresh })
  return response.data
}


// Export all functions as a single object
const authService = { register, login, getProfile, refreshToken }
export default authService