import './App.css'
// React Router components for client-side routing
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Sign In page component
import SignIn from './pages/auth/login/signin/SignIn.jsx'
// Dashboard component
import Dashboard from './pages/superadmin/dashboard/Dashboard.jsx' 
// Vendor Dashboard component
import VendorDashboard from './pages/vendor/dashboard/VendorDashboard.jsx'
// Subscription Plan component
import SubscriptionPlan from './pages/superadmin/subscriptionplan/SubscriptionPlan.jsx'
import ProfilePage from './pages/profile/ProfilePage.jsx';
import PartnerSignup from './pages/auth/partner/PartnerSignup.jsx';
// License Inventory component
import LicenseInventory from './pages/vendor/licenseInventory/LicenseInventory.jsx'
// Assigned Clients component
import AssignedClients from './pages/vendor/assignedclients/AssignedClients.jsx'

// Add-on Plan component
import AddonPlan from './pages/superadmin/subscriptionplan/AddonPlan.jsx'

// Vendor Discount component
import VendorDiscount from './pages/superadmin/discount&offers/VendorDiscount.jsx'

// Offer Management component
import OfferManagement from './pages/superadmin/discount&offers/OfferManagement.jsx'

// Referral Configuration component
import RefferalConfig from './pages/superadmin/discount&offers/RefferalConfig.jsx'
import CADashboard from './pages/ca/dashboard/CADashboard.jsx';
import RedemptionPending from './pages/ca/redemptionpending/RedemptionPending.jsx';
import Redemption from './pages/ca/redemption/Redemption.jsx';


/**
 * Main application component
 * Handles client-side routing using React Router
 */
function App() {
  // Get base path from environment or default to '/'
  const basePath = import.meta.env.VITE_BASE_PATH || '/';
  
  return (
    // BrowserRouter enables routing using browser with dynamic base path
    <BrowserRouter basename={basePath}>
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
        
        <Route
          path="/profile"
          element={<ProfilePage/>}
        />
        <Route path="/partnerwithus" element={<PartnerSignup />} />
        {/* Dashboard route */}
        <Route path="/dashboard" element={<Dashboard />} />
        {/* License Inventory route */}
        <Route path="/licenseinventory" element={<LicenseInventory />} />

        {/* Vendor Dashboard route */}
        <Route path="/vendordashboard" element={<VendorDashboard />} />
         {/* Subscription Plan route */}
        <Route path="/subscriptionplan" element={<SubscriptionPlan />} />
        {/* Assigned Clients route */}
        <Route path="/assignedclients" element={<AssignedClients />} />
        {/* Add-on Plans Route */}
        <Route path="/addonplans" element={<AddonPlan />} />
         {/* CA Dashboard route */}
        <Route path="/cadashboard" element={<CADashboard/>} />
        {/* Redemption Pending route */}
        <Route path="/redemption/pending" element={<RedemptionPending />} />
        {/* Redemption route */}
        <Route path="/redemption" element={<Redemption />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
