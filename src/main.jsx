import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@fontsource/gabriela";
import "@fontsource/cormorant/400.css"; // и другие веса по необходимости
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
