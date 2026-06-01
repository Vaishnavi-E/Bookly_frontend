/**
 * services/contactService.js
 * ==========================
 * Contact form API calls.
 */

import axios from 'axios'

const API_URL = 'http://localhost:8000/api'

/**
 * submitContact(data)
 * -------------------
 * Submits a contact form message.
 * data = { name, email, subject, message }
 */
const submitContact = async (data) => {
  const response = await axios.post(`${API_URL}/contact/`, data)
  return response.data
}

const contactService = { submitContact }
export default contactService