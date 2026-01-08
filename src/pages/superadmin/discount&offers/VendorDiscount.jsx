// src/pages/superadmin/discount&offers/VendorDiscount.jsx
import React, { useState, useEffect } from 'react';
import './VenderDiscount.css';
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import PageHeader from '../../../components/common/pageheader/PageHeader';
import SubscriptionCard from '../../../components/common/subscriptioncard/SubscriptionCard';

const VendorDiscount = () => {
  const [loading, setLoading] = useState(false);
  const [discounts, setDiscounts] = useState([]);

  useEffect(() => {
    fetchDiscounts();
  }, []);

  const fetchDiscounts = async () => {
    setLoading(true);
    try {
      // Mock data for now
      const mockDiscounts = [
        {
          id: 1,
          name: 'Tech Ltd',
          subtitle: 'TECH20',
          status: 'ACTIVE',
          price: 20,
          period: 'per discount',
          stats: {
            code: 'TECH20',
            subscribers: "-",
            revenue: "-"
          },
          features: [
            'Discount: 20%',
            'Valid: 2024-01-01 to 2024-12-31',
            'Special discount for tech solutions'
          ]
        },
        {
          id: 2,
          name: 'Global Ltd',
          subtitle: 'GLOBAL15',
          status: 'ACTIVE',
          price: 15,
          period: 'per discount',
          stats: {
            code: 'GLOBAL15',
            subscribers: "-",
            revenue: "-"
          },
          features: [
            'Discount: 15%',
            'Valid: 2024-06-01 to 2024-11-30',
            'Seasonal discount offer'
          ]
        }
      ];
      setDiscounts(mockDiscounts);
    } catch (error) {
      console.error('Failed to fetch discounts:', error);
      alert('Failed to load vendor discounts');
    } finally {
      setLoading(false);
    }
  };

  const handleEditDiscount = (discount) => {
    console.log('Edit discount:', discount);
  };

  // function to handle create discount
  const handleCreateDiscount = () => {
    console.log('Create discount clicked');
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
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default VendorDiscount;
