import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { LearningContext } from "./context/LearningContext"

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <LearningContext>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </LearningContext>
  </StrictMode>,
)
