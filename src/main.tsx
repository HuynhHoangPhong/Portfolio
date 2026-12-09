import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/jersey-15/400.css'
import '@fontsource/vt323/400.css'
import './styles.css'
import App from './App'

const Page = import.meta.env.DEV &&
  ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname) &&
  /^\/admin\/?$/.test(location.pathname)
  ? (await import('./components/admin/PortfolioAdmin')).default
  : App

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Page />
  </StrictMode>,
)
