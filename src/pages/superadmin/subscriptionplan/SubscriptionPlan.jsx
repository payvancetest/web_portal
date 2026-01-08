// src/pages/superadmin/subscriptionplan/SubscriptionPlan.jsx
import React, { useState, useEffect } from 'react';
import './SubscriptionPlan.css';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import Button from '../../../components/common/button/Button';
import PopUp from '../../../components/common/popups/PopUp';
import InputField from '../../../components/common/inputfield/InputField';
import OptionInputBox from '../../../components/common/optioninputbox/OptionInputBox';
// import Checkbox from '../../../components/common/checkbox/Checkbox';
import Checkbox from '../../../components/common/checkbox/Checkbox';
import Toggle from '../../../components/common/togglebutton/Toggle';
import SubscriptionCard from '../../../components/common/subscriptioncard/SubscriptionCard';
import PageHeader from '../../../components/common/pageheader/PageHeader';

// import plan services
import { planServices } from '../../../services/apiService';

const SubscriptionPlan = () => {
  const [isCreatePopupOpen, setIsCreatePopupOpen] = useState(false);

// state for create plan 
const [isSubmitting, setIsSubmitting] = useState(false);

// state for plans for subscription card
const [plans, setPlans] = useState([]);
// state for loading 
const [loadingPlans, setLoadingPlans] = useState(false);

  // Fetch plans on component mount
  useEffect(() => {
    fetchPlans();
  }, []);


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
    // description: formData.planDescription,active/inactive
    is_active: formData.status === 'active' ? '1' : '0',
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

    // fetch plans again to show the newly created plan
    await fetchPlans();

    // 🔜 later you can refresh plan list here
  }
 finally {
    setIsSubmitting(false);
  }
};


// ======================================
// FETCH PLANS API CALL
// ======================================
const fetchPlans = async () => {
  setLoadingPlans(true);
  try {
    const response = await planServices.getAllPlans();
    // backend usually sends array directly or inside data
    const apiPlans = response.data;

    // Map backend response → UI card format
    const mappedPlans = apiPlans.map((plan) => ({
      id: plan.id,
      name: plan.name,
      subtitle: plan.code,
      status: plan.is_active === "1" ? "ACTIVE" : "INACTIVE",
      price: plan.plan_price?.amount ?? 0,
      period:
        plan.plan_price?.billing_period === "yearly"
          ? "per 12 months"
          : "per 1 month",
      stats: {
        code: plan.code,
        subscribers: "-",
        revenue: "-"
      },
      features: [
        `Users: ${plan.plan_limitation?.allowed_user_count}`,
        `Companies: ${plan.plan_limitation?.allowed_company_count}`,
        plan.is_separate_db === "1" ? "Separate DB" : "Shared DB"
      ]
    }));

    setPlans(mappedPlans);
  } finally {
    setLoadingPlans(false);
  }
};


  return (
    // page container component
    <PageContainer>
      {/* // super admin layout component */}
      <SuperAdminLayout>
        {/* // subscription container div start */}
        <div className="subscription-container">
          {/* Page Header Component */}
          <PageHeader 
            title="Subscription Plans"
            subtitle="Manage subscription plans and pricing"
            button={<button className="create-plan-btn" onClick={handleCreatePlan}>Create Plan</button>}
          />

          {/* subscription plans grid div start */}
          <div className="plans-grid">
              {loadingPlans ? (
                <p>Loading subscription plans...</p>
              ) : plans.length === 0 ? (
                <p>No subscription plans found</p>
              ) : (
              plans.map((plan) => (
                <SubscriptionCard
                  key={plan.id}
                  plan={plan}
                  onEdit={handleEditPlan}
                />
              ))
            )}
            
          </div>
          {/* subscription create popup div end */}
        </div>

        {/* // subscription create popup div start */}
        {/* popup div start */}
        <PopUp
          isOpen={isCreatePopupOpen}
          onClose={handleCloseCreatePopup}
          title="Create New Subscription Plan"
          // added subtitle to popup
          subtitle="Configure subscription plan settings and pricing"
          size="large"
        >
          {/* added input fields */}
          <div className="create-plan-form">
            <div className="form-row">
              {/* plan code */}
              <InputField
                label="Plan Code"
                name="planCode"
                value={formData.planCode}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
              />
              {/* plan name */}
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
              {/* allowed users */}
              <InputField
                label="Allowed Users"
                name="allowedUsers"
                value={formData.allowedUsers}
                onChange={handleInputChange}
                type="number"
                required
                classN="large"
              />
              {/* allowed company */}
              <InputField
                label="Allowed Company"
                name="allowedCompany"
                value={formData.allowedCompany}
                onChange={handleInputChange}
                type="number"
                required
                classN="large"
              />
            </div>

            <div className="form-row">
              {/* period type */}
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
              {/* plan price */}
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
              {/* status */}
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
              {/* database shared or  not */}
              <Toggle
                isOn={!formData.databaseShared}
                onToggle={(newValue) => setFormData(prev => ({ ...prev, databaseShared: !newValue }))}
                labelOn="Separate Database"
                labelOff="Shared Database"
                size="medium"
              />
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
          {/* create plan form div end */}
        </PopUp>
        {/*  popup div end */}
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default SubscriptionPlan;
