import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { buildId } from './pendo-build.js'

// Boot Pendo once with an anonymous visitor. The signed-in visitor is
// registered later with pendo.identify in useAuth.
pendo.initialize({
  buildId,
  visitor: {
    id: '',
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
