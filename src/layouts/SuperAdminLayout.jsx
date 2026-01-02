import React, { useState } from 'react';
import SuperAdminSidebar from '../components/common/sidebar/superadminsidebar/SuperadminSidebar';
import Navbar from '../components/common/navbar/Navbar';

const SuperAdminLayout = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <>
      <SuperAdminSidebar 
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
      />
      <Navbar isSidebarCollapsed={isSidebarCollapsed} />

      {/* Main content area */}
      <main className="app-main">
        {children}
      </main>
    </>
  );
};

export default SuperAdminLayout;
