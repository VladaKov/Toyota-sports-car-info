import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// Находим контейнер из index.html и подключаем к нему React.
const container = document.getElementById('root')
const root = createRoot(container)

// BrowserRouter даёт приложению доступ к адресу и истории переходов.
root.render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
