import './App.css'
// React Router components for client-side routing
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import SignIn from './pages/auth/login/signin/SignIn.jsx'
import Dashboard from './pages/superadmin/Dashboard/Dashboard.jsx' 
import VendorDashboard from './pages/vendor/dashboard/VendorDashboard.jsx'
import SubscriptionPlan from './pages/superadmin/subscriptionplan/SubscriptionPlan.jsx'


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

        {/* Dashboard route */}
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Vendor Dashboard route */}
        <Route path="/vendordashboard" element={<VendorDashboard />} />
        
        

        <Route
          path="/subscriptionplan"
          element={<SubscriptionPlan />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
