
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
        
        <div className="vendor-dashboard-content">
          <div className="vendor-dashboard-header">
            <h1 className="vendor-dashboard-title">Vendor Dashboard</h1>
            <p className="vendor-dashboard-subtitle">Welcome to your dashboard!</p>
          </div>

          <div className="vendor-dashboard-grid">
            <div className="vendor-dashboard-card">
              <div className="card-icon">
                <i className="bi bi-people"></i>
              </div>
              <div className="card-content">
                <h3 className="card-title">Total Users</h3>
                <p className="card-value">1,234</p>
                <span className="card-change positive">+12.5%</span>
              </div>
            </div>
            
            <div className="vendor-dashboard-card">
              <div className="card-icon">
                <i className="bi bi-currency-dollar"></i>
              </div>
              <div className="card-content">
                <h3 className="card-title">Revenue</h3>
                <p className="card-value">$45,678</p>
                <span className="card-change positive">+8.2%</span>
              </div>
            </div>
            
            <div className="vendor-dashboard-card">
              <div className="card-icon">
                <i className="bi bi-graph-up"></i>
              </div>
              <div className="card-content">
                <h3 className="card-title">Growth</h3>
                <p className="card-value">23.5%</p>
                <span className="card-change negative">-2.1%</span>
              </div>
            </div>
            
            <div className="vendor-dashboard-card">
              <div className="card-icon">
                <i className="bi bi-activity"></i>
              </div>
              <div className="card-content">
                <h3 className="card-title">Active Sessions</h3>
                <p className="card-value">892</p>
                <span className="card-change positive">+5.7%</span>
              </div>
            </div>
          </div>
        </div>
        
      </VendorLayout>
    </PageContainer>
  );
};

export default VendorDashboard;