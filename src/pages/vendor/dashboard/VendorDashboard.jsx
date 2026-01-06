
import React from 'react';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import VendorLayout from '../../../layouts/VendorLayout';
// Theme CSS
import '../../../theme/LightTheme.css';
import './VendorDashboard.css';

// Dashboard component
const VendorDashboard = () => {
  return (
    // PageContainer: common wrapper
    <PageContainer>
      <VendorLayout>
        
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Vendor Dashboard</h1>
            <p className="dashboard-subtitle">Welcome to your dashboard!</p>
          </div>
        </div>
        
      </VendorLayout>
    </PageContainer>
  );
};

export default VendorDashboard;