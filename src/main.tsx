import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from './app/App'
import { getState } from './app/store'
import { applyTheme } from './app/theme'

applyTheme(getState().theme) // avant le premier affichage : pas d'éclair clair en mode sombre

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Hors ligne : seulement sur le site compilé, jamais dans l'aperçu (qui n'accepte pas de service worker).
if (import.meta.env.MODE === 'production' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => { /* facultatif */ }) })
}
