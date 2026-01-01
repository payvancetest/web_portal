import React from 'react';
import SuperAdminSidebar from '../components/common/sidebar/superadminsidebar/SuperadminSidebar';
import Navbar from '../components/common/navbar/navbar';

const SuperAdminLayout = ({ children }) => {
  return (
    <>
    
      <SuperAdminSidebar />
      <Navbar />

      {/* Main content area */}
      <main className="app-main">
        {children}
      </main>
    </>
  );
};

export default SuperAdminLayout;
