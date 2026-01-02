// In Dashboard.jsx
// In src/pages/superadmin/Dashboard/Dashboard.jsx
// In src/pages/superadmin/Dashboard/Dashboard.jsx
import React from 'react';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import SuperAdminSidebar from '../../../components/common/sidebar/superadminsidebar/SuperadminSidebar';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';

const Dashboard = () => {
  return (
    
      <PageContainer >
        <SuperAdminLayout>
        <div >
        <h1>Super Admin Dashboard</h1>
        <p>Welcome to your dashboard!</p>
        </div>
        </SuperAdminLayout>
      </PageContainer>
   
  );
};

export default Dashboard;