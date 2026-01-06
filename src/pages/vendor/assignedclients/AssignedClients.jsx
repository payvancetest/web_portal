
import React from 'react';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import VendorLayout from '../../../layouts/VendorLayout';
// Theme CSS
import '../../../theme/LightTheme.css';
import './AssignedClients.css';

// Dashboard component
const AssignedClients = () => {
  return (
    // PageContainer: common wrapper
    <PageContainer>
      <VendorLayout>
        
        <div className="assigned-clients-content">
          <div className="assigned-clients-header">
            <h1 className="assigned-clients-title">Assigned Clients</h1>
            <p className="assigned-clients-subtitle">Manage and issue licences to your clients</p>
          </div>
        </div>
        
      </VendorLayout>
    </PageContainer>
  );
};

export default AssignedClients;