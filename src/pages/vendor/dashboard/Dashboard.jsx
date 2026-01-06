
import React from 'react';
// PageContainer: common wrapper
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
// Theme CSS
import '../../../theme/LightTheme.css';
import './Dashboard.css';

// Dashboard component
const Dashboard = () => {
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

export default Dashboard;