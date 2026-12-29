import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './weard/App.jsx'
import { loadTranslations } from './i18n/index.js'
import './styles.css'

const render = () => createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

// If the translations cannot be downloaded, show the page in English rather than nothing.
loadTranslations().catch((error) => console.error('Translations failed to load', error)).then(render)
