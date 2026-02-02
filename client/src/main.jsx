import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { AuthContext} from './context/AuthContext.jsx'
import { StudentContext } from './context/StudentContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthContext>
      <StudentContext>

    <App />
      </StudentContext>

    </AuthContext>

    </BrowserRouter>
  </StrictMode>,
)
