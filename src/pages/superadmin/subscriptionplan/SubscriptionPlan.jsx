// src/pages/superadmin/subscriptionplan/SubscriptionPlan.jsx
import React, { useState, useEffect } from 'react';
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
