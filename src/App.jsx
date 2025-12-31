import './App.css'
// React Router components for client-side routing
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
// Sign In page component
import SignIn from './pages/auth/login/signin/SignIn.jsx'

/**
 * Main application component
 * Handles client-side routing using React Router
 */
function App() {
  return (
    // BrowserRouter enables routing using browser 
    <BrowserRouter>
      <Routes>
        {/* Sign In page route*/}
        <Route path="/signin" element={<SignIn />} />
        {/* Redirects base URL (/) to /signin */}
        <Route path="/" element={<Navigate to="/signin" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
