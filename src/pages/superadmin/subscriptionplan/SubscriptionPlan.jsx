// src/pages/superadmin/subscriptionplan/SubscriptionPlan.jsx
import React, { useState } from 'react';
import './SubscriptionPlan.css';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import SubscriptionCard from '../../../components/common/subscriptioncard/SubscriptionCard';
import PopUp from '../../../components/common/popups/PopUp';
// import InputField from '../../../components/common/inputfield/InputField';
import InputField from '../../../components/common/inputfield/InputField';
// import OptionInputBox from '../../../components/common/optioninputbox/OptionInputBox';
import OptionInputBox from '../../../components/common/optioninputbox/OptionInputBox';
// import Checkbox from '../../../components/common/checkbox/Checkbox';
import Checkbox from '../../../components/common/checkbox/Checkbox';

// import plan services
import { planServices } from '../../../services/apiService';

const SubscriptionPlan = () => {
  const [isCreatePopupOpen, setIsCreatePopupOpen] = useState(false);

// state for create plan 
const [isSubmitting, setIsSubmitting] = useState(false);

  // form data for create plan
  const [formData, setFormData] = useState({
    planCode: '',
    planName: '',
    allowedUsers: '',
    allowedCompany: '',
    periodType: 'monthly',
    planPrice: '',
    status: 'active',
    databaseShared: true
  });

  // handle edit plan
  const handleEditPlan = (plan) => {

    // TODO: Implement edit functionality
  };
  // handle create plan
  const handleCreatePlan = () => {
    setIsCreatePopupOpen(true);
  };

  // handle close create popup
  const handleCloseCreatePopup = () => {
    setIsCreatePopupOpen(false);
  };

  // handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  // ======================================
// CREATE PLAN API CALL
// ======================================
const handleSubmitCreatePlan = async () => {
  setIsSubmitting(true);

  // payload for create plan
  const payload = {
    code: formData.planCode,
    name: formData.planName,
    is_active: formData.status === '1' ? '1' : '0',
    is_separate_db: formData.databaseShared ? '0' : '1',
    plan_limitation: {
      allowed_user_count: Number(formData.allowedUsers),
      allowed_company_count: Number(formData.allowedCompany),
    },
    plan_price: {
      billing_period: formData.periodType,
      currency: 'INR',
      amount: Number(formData.planPrice),
    },
  };

  // create plan api call response
  try {
    const response = await planServices.createPlan(payload);
    console.log('Plan created:', response.data);

    alert('Subscription plan created successfully ✅');

    // close popup
    setIsCreatePopupOpen(false);

    // reset form (optional but recommended)
    setFormData({
      planCode: '',
      planName: '',
      allowedUsers: '',
      allowedCompany: '',
      periodType: 'monthly',
      planPrice: '',
      status: 'active',
      databaseShared: true,
    });

    // 🔜 later you can refresh plan list here
  } catch (error) {
  console.error("Create plan full error:", error);

  if (error.response) {
    // Server responded but with error status
    console.error("Status:", error.response.status);
    console.error("Response data:", error.response.data);
    console.error("Headers:", error.response.headers);

    alert(
      error.response.data?.message ||
      error.response.data?.error ||
      "Server rejected the request"
    );
  } else if (error.request) {
    // Request was sent but no response
    console.error("No response received:", error.request);
    alert("No response from server. Check backend / network.");
  } else {
    // Something else failed
    console.error("Error message:", error.message);
    alert(error.message);
  }
}
 finally {
    setIsSubmitting(false);
  }
};


  // plans data now its hardcoded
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
    // page container component
    <PageContainer>
      {/* // super admin layout component */}
      <SuperAdminLayout>
        {/* // subscription container div start */}
        <div className="subscription-container">
          {/* // subscription header div start */}
          <div className="subscription-header">
            {/* subscription title and subtitle div start */}
            <div>
              <h1 className="subscription-title">Subscription Plans</h1>
              <p className="subscription-subtitle">Manage subscription plans and pricing</p>
            </div>
            {/* subscription create plan button */}
            <button className="create-plan-btn" onClick={handleCreatePlan}>Create Plan</button>
          </div>

          {/* subscription plans grid div start */}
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

        {/* // subscription create popup div start */}
        <PopUp
          isOpen={isCreatePopupOpen}
          onClose={handleCloseCreatePopup}
          title="Create New Subscription Plan"
          size="large"
        >
          {/* added input fields */}
          <div className="create-plan-form">
            <div className="form-row">
              <InputField
                label="Plan Code"
                name="planCode"
                value={formData.planCode}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
              />
              <InputField
                label="Plan Name"
                name="planName"
                value={formData.planName}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
              />
            </div>

            <div className="form-row">
              <InputField
                label="Allowed Users"
                name="allowedUsers"
                value={formData.allowedUsers}
                onChange={handleInputChange}
                type="number"
                validationType="NUMBER"
                required
                classN="large"
              />
              <InputField
                label="Allowed Company"
                name="allowedCompany"
                value={formData.allowedCompany}
                onChange={handleInputChange}
                type="number"
                validationType="NUMBER"
                required
                classN="large"
              />
            </div>

            <div className="form-row">
              <OptionInputBox
                label="Period Type"
                name="periodType"
                value={formData.periodType}
                onChange={handleInputChange}
                options={[
                  { code: 'monthly', value: 'Monthly' },
                  { code: 'yearly', value: 'Yearly' }
                ]}
                required
                classN="large"
              />
              <InputField
                label="Plan Price (INR)"
                name="planPrice"
                value={formData.planPrice}
                onChange={handleInputChange}
                validationType="AMOUNT"
                required
                classN="large"
              />
            </div>

            <div className="form-row">
              <OptionInputBox
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleInputChange}
                options={[
                  { code: 'active', value: 'Active' },
                  { code: 'inactive', value: 'Inactive' }
                ]}
                required
                classN="large"
              />
              <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                <Checkbox
                  label="Shared by default"
                  checked={formData.databaseShared}
                  onChange={(e) => setFormData(prev => ({ ...prev, databaseShared: e.target.checked }))}
                  id="database-shared"
                />
              </div>
            </div>

            <div className="form-actions">
              <button
                  className="btn-full btn-primary"
                  onClick={handleSubmitCreatePlan}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Creating...' : 'Create Plan'}
              </button>

            </div>
          </div>
          {/* popup footer div end */}
        </PopUp>
        {/*  popup div end */}
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default SubscriptionPlan;
