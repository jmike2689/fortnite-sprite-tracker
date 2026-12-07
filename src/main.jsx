import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Capacitor } from '@capacitor/core'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './AuthContext' // Import the provider

// The iPhone app draws underneath the status bar. viewport-fit=cover lets CSS ask how tall that area is on this phone
// (see --top-space in index.css). Done here, not in index.html, because it would change how Android lays out too.
if (Capacitor.getPlatform() === 'ios') {
  document.documentElement.classList.add('ios-app')
  document.querySelector('meta[name=viewport]')?.setAttribute('content', 'width=device-width, initial-scale=1.0, viewport-fit=cover')
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)