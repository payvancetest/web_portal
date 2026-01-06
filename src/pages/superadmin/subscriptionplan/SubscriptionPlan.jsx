// src/pages/superadmin/subscriptionplan/SubscriptionPlan.jsx
import React, { useState } from 'react';
import './SubscriptionPlan.css';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import SubscriptionCard from '../../../components/common/subscriptioncard/SubscriptionCard';
import PopUp from '../../../components/common/popups/PopUp';

const SubscriptionPlan = () => {
  const [isCreatePopupOpen, setIsCreatePopupOpen] = useState(false);

  const handleEditPlan = (plan) => {
    console.log('Editing plan:', plan);
    // TODO: Implement edit functionality
  };

  const handleCreatePlan = () => {
    setIsCreatePopupOpen(true);
  };

  const handleCloseCreatePopup = () => {
    setIsCreatePopupOpen(false);
  };

  const plans = [
    {
      id: 1,
      name: "Starter",
      subtitle: "Perfect for small businesses",
      status: "ACTIVE",
      price: "999",
      period: "per 1 month",
      stats: {
        code: "SUB-START",
        subscribers: "45",
        revenue: "₹45k"
      },
      features: [
        "Up to 5 licenses",
        "Basic support",
        "Email notifications"
      ]
    },
    {
      id: 2,
      name: "Professional",
      subtitle: "For growing teams",
      status: "ACTIVE",
      price: "2,499",
      period: "per 1 month",
      stats: {
        code: "SUB-PRO",
        subscribers: "128",
        revenue: "₹320k"
      },
      features: [
        "Up to 25 licenses",
        "Priority support",
        "Advanced analytics",
        "API access"
      ]
    },
    {
      id: 3,
      name: "Enterprise",
      subtitle: "For large organizations",
      status: "ACTIVE",
      price: "9,999",
      period: "per 12 months",
      stats: {
        code: "SUB-ENT",
        subscribers: "23",
        revenue: "₹230k"
      },
      features: [
        "Unlimited licenses",
        "24/7 dedicated support",
        "Custom integrations",
        "White label"
      ]
    }
  ];

  return (
    <PageContainer>
      <SuperAdminLayout>
        <div className="subscription-container">
          <div className="subscription-header">
            <div>
              <h1 className="subscription-title">Subscription Plans</h1>
              <p className="subscription-subtitle">Manage subscription plans and pricing</p>
            </div>
            <button className="create-plan-btn" onClick={handleCreatePlan}>+ Create Plan</button>
          </div>

          <div className="plans-grid">
            {plans.map((plan) => (
              <SubscriptionCard 
                key={plan.id} 
                plan={plan} 
                onEdit={handleEditPlan}
              />
            ))}
          </div>
        </div>
        
        <PopUp 
          isOpen={isCreatePopupOpen}
          onClose={handleCloseCreatePopup}
          title="Create New Subscription Plan"
          size="large"
        >
          <div>
            <h3>Create a new subscription plan</h3>
            <p>Form fields for creating a new subscription plan will go here.</p>
            <div style={{ marginTop: '20px' }}>
              <button 
                className="create-plan-btn" 
                onClick={handleCloseCreatePopup}
                style={{ marginRight: '10px' }}
              >
                Cancel
              </button>
              <button className="create-plan-btn">
                Create Plan
              </button>
            </div>
          </div>
        </PopUp>
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default SubscriptionPlan;
