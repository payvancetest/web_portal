// src/pages/superadmin/discount&offers/OfferManagement.jsx
import React, { useState, useEffect } from 'react';
// css file import
import './OfferManagement.css';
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

// offer management component 
const OfferManagement = () => {
  const [loading, setLoading] = useState(false);
  const [offers, setOffers] = useState([]);
  const [isCreatePopupOpen, setIsCreatePopupOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form data for create offer
  const [formData, setFormData] = useState({
    offerType: 'percentage',
    offerValue: '',
    percentageValue: ''
  });

  // useEffect to fetch offers
  useEffect(() => {
    fetchOffers();
  }, []);

  // function to fetch offers now its hardcoded
  const fetchOffers = async () => {
    setLoading(true);
    try {
      // Mock data for now
      const mockOffers = [
        {
          id: 1,
          name: 'Tech Ltd',
          subtitle: 'TECH20',
          status: 'ACTIVE',
          price: 20,
          period: 'per offer',
          stats: {
            code: 'TECH20',
            subscribers: "-",
            revenue: "-"
          },
          features: [
            'Offer: 20%',
            'Valid: 2024-01-01 to 2024-12-31',
            'Special offer for tech solutions'
          ]
        },
        {
          id: 2,
          name: 'Global Ltd',
          subtitle: 'GLOBAL15',
          status: 'ACTIVE',
          price: 15,
          period: 'per offer',
          stats: {
            code: 'GLOBAL15',
            subscribers: "-",
            revenue: "-"
          },
          features: [
            'Offer: 15%',
            'Valid: 2024-06-01 to 2024-11-30',
            'Seasonal offer'
          ]
        }
      ];
      setOffers(mockOffers);
    } catch (error) {
      console.error('Failed to fetch offers:', error);
      alert('Failed to load offers');
    } finally {
      setLoading(false);
    }
  };

  // function to handle edit offer
  const handleEditOffer = (offer) => {
    console.log('Edit offer:', offer);
  };

  // function to handle create offer
  const handleCreateOffer = () => {
    setIsCreatePopupOpen(true);
  };

  // function to handle close create popup
  const handleCloseCreatePopup = () => {
    setIsCreatePopupOpen(false);
    setFormData({
      offerType: 'percentage',
      offerValue: '',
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

  // function to handle submit create offer
  const handleSubmitCreateOffer = async () => {
    setIsSubmitting(true);
    try {
      console.log('Creating offer:', formData);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      alert('Offer created successfully ✅');
      setIsCreatePopupOpen(false);
      setFormData({
        offerType: 'percentage',
        offerValue: '',
        percentageValue: ''
      });
      
      await fetchOffers();
    } catch (error) {
      console.error('Create offer error:', error);
      alert('Failed to create offer');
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
            title="Offer Management"
            subtitle="Manage special offers and promotions"
            // button component to create offer
            button={<button className="create-plan-btn" onClick={handleCreateOffer}>Create Offer</button>}
          />

          {/* subscription plans grid div start */}
          <div className="plans-grid">
              {loading ? (
                <p>Loading offers...</p>
              ) : offers.length === 0 ? (
                <p>No offers found</p>
              ) : (
              offers.map((offer) => (
                <SubscriptionCard
                  key={offer.id}
                  plan={offer}
                  onEdit={handleEditOffer}
                />
              ))
            )}
            
          </div>
        </div>

        {/* // offer create popup div start */}
        <PopUp
          isOpen={isCreatePopupOpen}
          onClose={handleCloseCreatePopup}
          title="Create Offer"
          size="large"
        >
          {/* create offer form div start */}
          <div className="create-plan-form">
            <div className="form-table">
            <div className="form-row">
              <OptionInputBox
                label="Offer Type"
                name="offerType"
                value={formData.offerType}
                onChange={handleInputChange}
                options={[
                  { code: 'flat', value: 'Flat' },
                  { code: 'percentage', value: 'Percentage' }
                ]}
                required
                classN="large"
              />
              </div>

              {/* input field for offer value */}
              <div className="form-row">
              {formData.offerType === 'percentage' ? (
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
                  name="offerValue"
                  value={formData.offerValue}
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
                onClick={handleSubmitCreateOffer}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Creating...' : 'Create Offer'}
              </button>
            </div>
            {/* form actions div end */}
          </div>
          {/* create offer form div end */}
        </PopUp>
        {/* // offer create popup div end */}
      </SuperAdminLayout>
      {/* // subscription container div end */}
    </PageContainer>
    // page container div end
  );
};

export default OfferManagement;