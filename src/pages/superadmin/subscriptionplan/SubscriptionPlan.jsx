// src/pages/superadmin/subscriptionplan/SubscriptionPlan.jsx
import React from 'react';
import './SubscriptionPlan.css';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';

const SubscriptionPlan = () => {
  return (
    <PageContainer>
      <SuperAdminLayout>
        <div className="subscription-plan-page">
          <div className="plans-header">
            <h1 className="plans-title">Subscription Plans</h1>
            <p className="plans-subtitle">Manage your subscription plans and pricing</p>
          </div>
        </div>
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default SubscriptionPlan;
