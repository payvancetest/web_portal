// src/pages/superadmin/discount&offers/RefferalConfig.jsx
import React, { useState, useEffect } from 'react';
// css file import
import './VenderDiscount.css';
// super admin layout import
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
// page container import
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
// page header import
import PageHeader from '../../../components/common/pageheader/PageHeader';
// subscription card import
import SubscriptionCard from '../../../components/common/subscriptioncard/SubscriptionCard';
// pop up import
import PopUp from '../../../components/common/popups/PopUp';
// input field import
import InputField from '../../../components/common/inputfield/InputField';
// option input box import
import OptionInputBox from '../../../components/common/optioninputbox/OptionInputBox';
// referral program services import
import { referralProgramServices } from '../../../services/apiService';



// referral config component 
const RefferalConfig = () => {
  const [loading, setLoading] = useState(false);
  const [referrals, setReferrals] = useState([]);
  const [isCreatePopupOpen, setIsCreatePopupOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form data for create referral
  const [formData, setFormData] = useState({
    referralCode: '',
    referralName: '',
    rewardType: 'percentage',
    rewardValue: '',
    maxPerReferrer: '',
    referralStatus: 'active',
    rewardPercentage: '',
    ownerType: 'CA'
  });

  // useEffect to fetch referrals
  useEffect(() => {
    fetchReferrals();
  }, []);

  // function to fetch referrals now its hardcoded
  const fetchReferrals = async () => {
  setLoading(true);
  try {
    const { data } = await referralProgramServices.getAllReferrals();

    const formatted = data.map((item) => ({
      id: item.id,
      name: item.name,
      subtitle: item.code,
      status: item.status,
      price: item.rewardType === 'PERCENTAGE'
        ? item.rewardPercentage
        : item.rewardValue,
      period: 'per referral',
      stats: {
        code: item.code,
        subscribers: "-",
        revenue: "-"
      },
      features: [
        `Reward Type: ${item.rewardType}`,
        item.rewardType === 'PERCENTAGE'
          ? `Reward Percentage: ${item.rewardPercentage}%`
          : `Reward Value: ₹${item.rewardValue}`,
        `Max Per Referrer: ${item.maxPerReferrer}`,
        `Owner Type: ${item.ownerType}`
      ]
    }));

    setReferrals(formatted);
  } catch (error) {
    console.error('Failed to fetch referrals:', error);
    alert('Failed to load referral configurations ❌');
  } finally {
    setLoading(false);
  }
};


  // function to handle edit referral
  const handleEditReferral = (referral) => {
    console.log('Edit referral:', referral);
  };

  // function to handle create referral
  const handleCreateReferral = () => {
    setIsCreatePopupOpen(true);
  };

  // function to handle close create popup
  const handleCloseCreatePopup = () => {
    setIsCreatePopupOpen(false);
    setFormData({
      referralCode: '',
      referralName: '',
      rewardType: 'percentage',
      rewardValue: '',
      maxPerReferrer: '',
      referralStatus: 'active',
      rewardPercentage: '',
      ownerType: 'CA'
    });
  };

  // function to handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // function to handle submit create referral
  const handleSubmitCreateReferral = async () => {
  setIsSubmitting(true);

  try {
    // create payload
    const payload = {
      id: null, // null for create, set value for update
      code: formData.referralCode,
      name: formData.referralName,
      ownerType: formData.ownerType,
      rewardType: formData.rewardType === 'percentage' ? 'PERCENTAGE' : 'FLAT',
      rewardValue:
        formData.rewardType === 'flat'
          ? Number(formData.rewardValue)
          : null,
      rewardPercentage:
        formData.rewardType === 'percentage'
          ? Number(formData.rewardPercentage)
          : null,
      maxPerReferrer: Number(formData.maxPerReferrer || 0),
      status: formData.referralStatus.toUpperCase()
    };

    console.log("Referral Payload:", payload);

    await referralProgramServices.upsertReferral(payload);

    alert('Referral configuration created successfully ✅');
    handleCloseCreatePopup();
    fetchReferrals();

  } catch (error) {
    console.error('Create referral error:', error);
    alert('Failed to create referral configuration ❌');
  } finally {
    setIsSubmitting(false);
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
            title="Referral Configuration"
            subtitle="Manage referral codes and offers"
            // button component to create referral
            button={<button className="create-plan-btn" onClick={handleCreateReferral}>Create Referral</button>}
          />

          {/* subscription plans grid div start */}
          <div className="plans-grid">
              {loading ? (
                <p>Loading referral configurations...</p>
              ) : referrals.length === 0 ? (
                <p>No referral configurations found</p>
              ) : (
              referrals.map((referral) => (
                <SubscriptionCard
                  key={referral.id}
                  plan={referral}
                  onEdit={handleEditReferral}
                />
              ))
            )}
            
          </div>
        </div>

        {/* // referral create popup div start */}
        <PopUp
          isOpen={isCreatePopupOpen}
          onClose={handleCloseCreatePopup}
          title="Create Referral Configuration"
          // added subtitle to popup
          subtitle="Configure referral settings and offers"
          size="large"
        >
          {/* create referral form div start */}
          <div className="create-plan-form">
            <div className="form-table">
            <div className="form-row">
              <InputField
                label="Referral Code"
                name="referralCode"
                value={formData.referralCode}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
                placeholder="REF001"
              />
              <InputField
                label="Referral Name"
                name="referralName"
                value={formData.referralName}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
                placeholder="Tech Solutions Referral"
              />
            </div>
            <div className="form-row">
              <OptionInputBox
                label="Reward Type"
                name="rewardType"
                value={formData.rewardType}
                onChange={handleInputChange}
                options={[
                  { code: 'flat', value: 'Flat' },
                  { code: 'percentage', value: 'Percentage' }
                ]}
                required
                classN="large"
              />
              {formData.rewardType === 'percentage' ? (
                <InputField
                  label="Reward Percentage"
                  name="rewardPercentage"
                  value={formData.rewardPercentage}
                  onChange={handleInputChange}
                  validationType="PERCENTAGE"
                  required
                  classN="large"
                  placeholder="15%"
                />
              ) : (
                <InputField
                  label="Reward Value"
                  name="rewardValue"
                  value={formData.rewardValue}
                  onChange={handleInputChange}
                  validationType="AMOUNT"
                  required
                  classN="large"
                  placeholder="500"
                />
              )}
            </div>
            <div className="form-row">
              {formData.rewardType === 'flat' && (
                <InputField
                  label="Max Per Referrer"
                  name="maxPerReferrer"
                  value={formData.maxPerReferrer}
                  onChange={handleInputChange}
                  validationType="NUMBER"
                  required
                  classN="large"
                  placeholder="10"
                />
              )}
              <OptionInputBox
                label="Referral Status"
                name="referralStatus"
                value={formData.referralStatus}
                onChange={handleInputChange}
                options={[
                  { code: 'active', value: 'Active' },
                  { code: 'inactive', value: 'Inactive' }
                ]}
                required
                classN="large"
              />
              <OptionInputBox
                label="Owner Type"
                name="ownerType"
                value={formData.ownerType}
                onChange={handleInputChange}
                options={[
                  { code: 'CA', value: 'CA' },
                  { code: 'Tenent', value: 'Tenent' }
                ]}
                required
                classN="large"
              />
            </div>
            
            </div>
            {/* form actions div start */}
            <div className="form-actions">
              <button
                className="btn-full btn-primary"
                onClick={handleSubmitCreateReferral}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Referral'}
              </button>
            </div>
            {/* form actions div end */}
          </div>
          {/* create referral form div end */}
        </PopUp>
        {/* // referral create popup div end */}
      </SuperAdminLayout>
      {/* // subscription container div end */}
    </PageContainer>
    // page container div end
  );
};

export default RefferalConfig;