/**
 * main.jsx
 * ========
 * This is the ENTRY POINT of the entire React application.
 * It's the first file that runs when the app starts.
 *
 * What it does:
 * 1. Imports React and ReactDOM
 * 2. Imports Bootstrap CSS (global styles)
 * 3. Imports our root App component
 * 4. "Mounts" the App into the HTML page (index.html has <div id="root">)
 */

import React from 'react'
import ReactDOM from 'react-dom/client'

// ── Bootstrap CSS ──
// This imports ALL of Bootstrap's CSS globally
// Makes Bootstrap classes like btn, container, row, col available everywhere
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
// ── React Toastify CSS ──
// Required for toast notifications to look correct
import 'react-toastify/dist/ReactToastify.css'

// ── Our App Component ──
import App from './App.jsx'

// ── Global Custom Styles ──
import './index.css'

// ── Mount React App ──
// document.getElementById('root') finds the <div id="root"> in index.html
// ReactDOM.createRoot() creates the React root
// .render(<App />) renders our App component into that div
ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode runs extra checks during development (not in production)
  // It may cause some effects to run twice — this is intentional
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
