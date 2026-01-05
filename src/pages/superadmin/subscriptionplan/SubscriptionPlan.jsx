// src/pages/superadmin/subscriptionplan/SubscriptionPlan.jsx
import React, { useMemo } from 'react';
import './SubscriptionPlan.css';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import Table from '../../../components/common/table/Table';
import { subscriptionPlanColumns } from '../../../components/common/table/config/columnConfig';

const SubscriptionPlan = () => {
  // Mock data for plans
  const plansData = useMemo(() => [
    {
      id: 1,
      name: 'Basic Plan',
      price: 9.99,
      duration: 'Monthly',
      users: 10,
      features: 'Basic features, 10GB storage',
      status: 'active',
      createdDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'Pro Plan',
      price: 19.99,
      duration: 'Monthly',
      users: 50,
      features: 'Advanced features, 100GB storage',
      status: 'active',
      createdDate: '2024-01-20',
    },
    {
      id: 3,
      name: 'Enterprise Plan',
      price: 49.99,
      duration: 'Monthly',
      users: 200,
      features: 'All features, 500GB storage, Priority support',
      status: 'active',
      createdDate: '2024-01-25',
    },
    {
      id: 4,
      name: 'Starter Plan',
      price: 4.99,
      duration: 'Monthly',
      users: 5,
      features: 'Basic features, 5GB storage',
      status: 'inactive',
      createdDate: '2024-02-01',
    },
    {
      id: 5,
      name: 'Business Plan',
      price: 29.99,
      duration: 'Monthly',
      users: 100,
      features: 'Business features, 250GB storage',
      status: 'pending',
      createdDate: '2024-02-05',
    },
    {
      id: 6,
      name: 'Ultimate Plan',
      price: 99.99,
      duration: 'Yearly',
      users: 500,
      features: 'All features, 1TB storage, Dedicated support',
      status: 'active',
      createdDate: '2024-02-10',
    },
    {
      id: 7,
      name: 'Trial Plan',
      price: 99,
      duration: '14 Days',
      users: 3,
      features: 'Limited features, 1GB storage',
      status: 'expired',
      createdDate: '2024-02-15',
    },
    {
      id: 8,
      name: 'Premium Plan',
      price: 39.99,
      duration: 'Monthly',
      users: 150,
      features: 'Premium features, 300GB storage',
      status: 'active',
      createdDate: '2024-02-20',
    },
  ], []);

  return (
    <PageContainer>
      <SuperAdminLayout>
        <div className="subscription-plan-page">
          <div className="plans-header">
            <h1 className="plans-title">Subscription Plans</h1>
            <p className="plans-subtitle">Manage your subscription plans and pricing</p>
          </div>
          
          <div className="plans-content">
            <Table
              data={plansData}
              columns={subscriptionPlanColumns}
              editAction={true}  // Show edit button and navigate
              viewAction={true}  // Show view button and navigate
              approveAction={true}  // Show approve button and navigate
              cancelAction={true}  // Show cancel button and navigate
              keyIssueAction={true}  // Show key issue button and navigate
              deleteAction={true}  // Show delete button and navigate
              basePath="/signin"  // Base path for navigation
              searchable={true}
              pagination={true}
              pageSize={5}
              className="plans-table"
            />
          </div>
        </div>
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default SubscriptionPlan;
