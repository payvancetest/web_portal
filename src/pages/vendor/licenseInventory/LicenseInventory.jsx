
import React from 'react';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import VendorLayout from '../../../layouts/VendorLayout';
// Theme CSS
import '../../../theme/LightTheme.css';
import './LicenseInventory.css';

// Dashboard component
const LicenseInventory = () => {
  return (
    // PageContainer: common wrapper
    <PageContainer>
      <VendorLayout>
        
        <div className="license-inventory-content">
          <div className="license-inventory-header">
            <h1 className="license-inventory-title">License Inventory</h1>
            <p className="license-inventory-subtitle">Manage your licence batch requests</p>
          </div>
        </div>
        
      </VendorLayout>
    </PageContainer>
  );
};

export default LicenseInventory;