import './App.css'
// React Router components for client-side routing
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Sign In page component
import SignIn from './pages/auth/login/signin/SignIn.jsx'

// Dashboard component
import Dashboard from './pages/superadmin/Dashboard/Dashboard.jsx'  

// Subscription Plan component
import SubscriptionPlan from './pages/superadmin/subscriptionplan/SubscriptionPlan.jsx'

// Add-on Plan component
import AddonPlan from './pages/superadmin/subscriptionplan/AddonPlan.jsx'

// Vendor Discount component
import VendorDiscount from './pages/superadmin/discount&offers/VendorDiscount.jsx'

// Offer Management component
import OfferManagement from './pages/superadmin/discount&offers/OfferManagement.jsx'

// Referral Configuration component
import RefferalConfig from './pages/superadmin/discount&offers/RefferalConfig.jsx'


/**
 * Main application component
 * Handles client-side routing using React Router
 */
function App() {
  return (
    // BrowserRouter enables routing using browser 
    <BrowserRouter>
     {/* Toast container (add only once in whole app) */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        theme="light"
        newestOnTop
      />
      <Routes>
        {/* Sign In page route*/}
        <Route path="/signin" element={<SignIn />} />
        {/* Redirects base URL (/) to /signin */}
        
        {/* Dashboard route */}
        <Route path="/dashboard" element={<Dashboard />} />
        
        <Route path="/" element={<Navigate to="/signin" replace />} />

        <Route
          path="/subscriptionplan"
          element={<SubscriptionPlan />}
        />   
        {/* Vendor Discount route */}
        <Route
          path="/vendordiscount"
          element={<VendorDiscount />}
        />

        {/* Offer Management route */}
        <Route
          path="/offermanagement"
          element={<OfferManagement />}
        />

        {/* Referral Configuration route */}
        <Route
          path="/referralconfiguration"
          element={<RefferalConfig />}
        />

        {/* Add-on Plans Route */}
        <Route
          path="/addonplans"
          element={<AddonPlan />}
        />

        
      </Routes>
    </BrowserRouter>
  )
}

export default App
