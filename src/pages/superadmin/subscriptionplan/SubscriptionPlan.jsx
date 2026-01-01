// src/pages/superadmin/subscriptionplan/SubscriptionPlan.jsx
import React from 'react';
import './SubscriptionPlan.css';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';

const SubscriptionPlan = () => {
  return (
    
    <PageContainer>
      <SuperAdminLayout>
        <div style={{ marginLeft: '250px', width: 'calc(100% - 250px)' }}>
          <h1>Subscription Plan</h1>
          <p>Welcome to your dashboard!</p>
        </div>
      </SuperAdminLayout>
    </PageContainer>
   
  );
};

export default SubscriptionPlan;
