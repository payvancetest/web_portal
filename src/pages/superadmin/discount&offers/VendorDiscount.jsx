// src/pages/superadmin/discount&offers/VendorDiscount.jsx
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
// vendor discount services import
import { vendorDiscountServices } from '../../../services/apiService';



// vendor discount component 
const VendorDiscount = () => {
  const [loading, setLoading] = useState(false);
  const [discounts, setDiscounts] = useState([]);
  const [isCreatePopupOpen, setIsCreatePopupOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form data for create discount
  const [formData, setFormData] = useState({
    discountType: 'percentage',
    discountValue: '',
    percentageValue: ''
  });

  // useEffect to fetch discounts
  useEffect(() => {
    fetchDiscounts();
  }, []);

  // function to fetch discounts now its hardcoded
 const fetchDiscounts = async () => {
  setLoading(true);
  try {
    // fetch discounts
    const { data } = await vendorDiscountServices.getAllDiscounts();

    // Map API response to SubscriptionCard format
    const formatted = data.map((item) => ({
      id: item.id,
      name: item.name,
      subtitle: item.type,
      status: "ACTIVE",
      price: item.value,
      period: "per discount",
      stats: {
        code: item.name,
        subscribers: "-",
        revenue: "-"
      },
      features: [
        `Discount Type: ${item.type}`,
        `Discount Value: ${item.value}`,
        `Effective Date: ${item.effectiveDate}`
      ]
    }));

    setDiscounts(formatted);
  } catch (error) {
    console.error("Failed to fetch discounts:", error);
    alert("Failed to load vendor discounts ❌");
  } finally {
    setLoading(false);
  }
};


  // function to handle edit discount
  const handleEditDiscount = (discount) => {
    console.log('Edit discount:', discount);
  };

  // function to handle create discount
  const handleCreateDiscount = () => {
    setIsCreatePopupOpen(true);
  };

  // function to handle close create popup
  const handleCloseCreatePopup = () => {
    setIsCreatePopupOpen(false);
    setFormData({
      discountType: 'percentage',
      discountValue: '',
      percentageValue: ''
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

  // function to handle submit create discount
const handleSubmitCreateDiscount = async () => {
  setIsSubmitting(true);

  try {
    // 🔹 Prepare API payload as per Swagger
    const payload = {
      type: formData.discountType === 'percentage' ? 'PERCENTAGE' : 'FLAT',
      name:
        formData.discountType === 'percentage'
          ? `${formData.percentageValue}% OFF`
          : `₹${formData.discountValue} OFF`,
      value:
        formData.discountType === 'percentage'
          ? Number(formData.percentageValue)
          : Number(formData.discountValue),
      effectiveDate: new Date().toISOString().split('T')[0] // YYYY-MM-DD
    };

    console.log("Vendor Discount Payload:", payload);

    await vendorDiscountServices.upsertDiscount(payload);

    alert('Vendor discount created successfully ✅');
    handleCloseCreatePopup();
    fetchDiscounts();

  } catch (error) {
    console.error('Create discount error:', error);
    alert('Failed to create vendor discount ❌');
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
            title="Vendor Discounts"
            subtitle="Manage vendor discount codes and offers"
            // button component to create discount
            button={<button className="create-plan-btn" onClick={handleCreateDiscount}>Create Discount</button>}
          />

          {/* subscription plans grid div start */}
          <div className="plans-grid">
              {loading ? (
                <p>Loading vendor discounts...</p>
              ) : discounts.length === 0 ? (
                <p>No vendor discounts found</p>
              ) : (
              discounts.map((discount) => (
                <SubscriptionCard
                  key={discount.id}
                  plan={discount}
                  onEdit={handleEditDiscount}
                />
              ))
            )}
            
          </div>
        </div>

        {/* // discount create popup div start */}
        <PopUp
          isOpen={isCreatePopupOpen}
          onClose={handleCloseCreatePopup}
          title="Create Vendor Discount"
          // added subtitle to popup
          subtitle="Configure discount settings and offers"
          size="large"
        >
          {/* create discount form div start */}
          <div className="create-plan-form">
            <div className="form-table">
            <div className="form-row">
              <OptionInputBox
                label="Discount Type"
                name="discountType"
                value={formData.discountType}
                onChange={handleInputChange}
                options={[
                  { code: 'flat', value: 'Flat' },
                  { code: 'percentage', value: 'Percentage' }
                ]}
                required
                classN="large"
              />
              {formData.discountType === 'percentage' ? (
                <InputField
                  label="Percentage"
                  name="percentageValue"
                  value={formData.percentageValue}
                  onChange={handleInputChange}
                  validationType="PERCENTAGE"
                  required
                  classN="large"
                  placeholder="20%"
                />
              ) : (
                <InputField
                  label="Value"
                  name="discountValue"
                  value={formData.discountValue}
                  onChange={handleInputChange}
                  validationType="AMOUNT"
                  required
                  classN="large"
                  placeholder="500"
                />
              )}
            </div>
            </div>
            {/* form actions div start */}
            <div className="form-actions">
              <button
                className="btn-full btn-primary"
                onClick={handleSubmitCreateDiscount}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Discount'}
              </button>
            </div>
            {/* form actions div end */}
          </div>
          {/* create discount form div end */}
        </PopUp>
        {/* // discount create popup div end */}
      </SuperAdminLayout>
      {/* // subscription container div end */}
    </PageContainer>
    // page container div end
  );
};

export default VendorDiscount;
