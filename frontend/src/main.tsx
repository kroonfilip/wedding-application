import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { GuestProvider } from './context/guestContext.tsx'
import App from './App.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <GuestProvider>
      <App />
    </GuestProvider>
  </StrictMode>,
)
