import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
// @ts-ignore: Allow side-effect CSS import without module declarations
import './index.css'

import { resolveRoute } from './routes'
import { preloadRoute } from './pageChunks'

// Load the current page's chunk first (its <link rel="modulepreload"> is already in the HTML), so the
// live app replaces the prerendered HTML with identical content and no loading state in between.
preloadRoute(resolveRoute(window.location.pathname, window.location.hash).page).finally(() => {
  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>,
  )
})
