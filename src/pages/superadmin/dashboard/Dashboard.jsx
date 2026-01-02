
import React from 'react';
// PageContainer: common wrapper
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
// SuperAdminLayout: layout component
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
// Theme CSS
import '../../../theme/LightTheme.css';
import './Dashboard.css';

// Dashboard component
const Dashboard = () => {
  return (
    // PageContainer: common wrapper
    <PageContainer>
      {/* SuperAdminLayout: layout component */}
      <SuperAdminLayout>
        {/* Dashboard content header*/}
        <div className="dashboard-content">
          <div className="dashboard-header">
            <h1 className="dashboard-title">Super Admin Dashboard</h1>
            <p className="dashboard-subtitle">Welcome to your dashboard!</p>
          </div>
          
          <div className="dashboard-grid">
            <div className="dashboard-card">
              <div className="card-icon">
                <i className="bi bi-people"></i>
              </div>
              <div className="card-content">
                <h3 className="card-title">Total Users</h3>
                <p className="card-value">1,234</p>
                <span className="card-change positive">+12.5%</span>
              </div>
            </div>
            
            <div className="dashboard-card">
              <div className="card-icon">
                <i className="bi bi-currency-dollar"></i>
              </div>
              <div className="card-content">
                <h3 className="card-title">Revenue</h3>
                <p className="card-value">$45,678</p>
                <span className="card-change positive">+8.2%</span>
              </div>
            </div>
            
            <div className="dashboard-card">
              <div className="card-icon">
                <i className="bi bi-graph-up"></i>
              </div>
              <div className="card-content">
                <h3 className="card-title">Growth</h3>
                <p className="card-value">23.5%</p>
                <span className="card-change negative">-2.1%</span>
              </div>
            </div>
            
            <div className="dashboard-card">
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
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default Dashboard;