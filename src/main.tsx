import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import { BreakNotice } from './components/BreakNotice'
import './styles/global.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BreakNotice />
    <App />
  </StrictMode>
)
