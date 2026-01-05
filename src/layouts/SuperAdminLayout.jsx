import React, { useState } from 'react';
import SuperAdminSidebar from '../components/common/sidebar/superadminsidebar/SuperadminSidebar';
import Navbar from '../components/common/navbar/Navbar';
// Imported the MainScreenContainer component
import MainScreenContainer from '../components/common/mainscreencontainer/MainScreenContainer';
import Footer from '../components/common/footer/Footer';
import { useEffect } from 'react';

const SuperAdminLayout = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  // Auto-collapse sidebar on width < 1024px
  useEffect(() => {
    const handleResize = () => {
      const shouldCollapse = window.innerWidth < 1024;
      setIsSidebarCollapsed(shouldCollapse);
    };
    // Set initial state
    handleResize();
    // Add resize listener
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);  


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
      <Footer />
    </>
  );
};

export default SuperAdminLayout;
