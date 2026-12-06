import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from 'styled-components'
import {theme} from "./styles/theme.js"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>

{/* ThemeProvider предоставляет тему оформления.
          Пока передаём пустой объект {} */}
    <ThemeProvider theme={theme}>
      <App />
    </ThemeProvider>
    
    </BrowserRouter>
  </StrictMode>,
)
    {/* BrowserRouter(маршутезация) управляет навигацией.
     Например: /, /movie, /faworite  */}