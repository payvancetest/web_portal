import React, { useState } from 'react';
import SuperAdminSidebar from '../components/common/sidebar/superadminsidebar/SuperadminSidebar';
import Navbar from '../components/common/navbar/Navbar';
// Imported the MainScreenContainer component
import MainScreenContainer from '../components/common/mainscreencontainer/MainScreenContainer';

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
      {/* Using the MainScreenContainer component */}
      <MainScreenContainer className={`with-navbar with-sidebar ${isSidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="main-content">
          {children}
        </div>
      </MainScreenContainer>
      {/* End of MainScreenContainer */}
    </>
  );
};

export default SuperAdminLayout;
