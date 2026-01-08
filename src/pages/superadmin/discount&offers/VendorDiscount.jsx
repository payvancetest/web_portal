import React, { useState, useEffect } from 'react';
import './VenderDiscount.css';

// Layout & UI Components
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';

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
          vendorName: 'Tech Solutions Inc',
          discountCode: 'TECH20',
          discountPercentage: 20,
          startDate: '2024-01-01',
          endDate: '2024-12-31',
          status: 'active',
          description: 'Special discount for tech solutions'
        },
        {
          id: 2,
          vendorName: 'Global Services Ltd',
          discountCode: 'GLOBAL15',
          discountPercentage: 15,
          startDate: '2024-06-01',
          endDate: '2024-11-30',
          status: 'active',
          description: 'Seasonal discount offer'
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

  return (
    <PageContainer>
      <SuperAdminLayout>
        <div className="subscription-container">
          <div className="discount-header">
            <h1 className="discount-title">Vendor Discounts</h1>
            <p className="discount-subtitle">Manage vendor discount codes and offers</p>
          </div>

          <div className="discounts-grid">
            {loading ? (
              <p>Loading vendor discounts...</p>
            ) : discounts.length === 0 ? (
              <p>No vendor discounts found</p>
            ) : (
              discounts.map((discount) => (
                <div key={discount.id} className="discount-card">
                  <div className="discount-card-header">
                    <h3 className="discount-vendor-name">{discount.vendorName}</h3>
                    <span className={`discount-status-badge ${discount.status === 'active' ? 'status-active' : 'status-inactive'}`}>
                      {discount.status.toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="discount-card-content">
                    <div className="discount-code">
                      <span className="discount-label">Code:</span>
                      <span className="discount-value">{discount.discountCode}</span>
                    </div>
                    
                    <div className="discount-percentage">
                      <span className="discount-label">Discount:</span>
                      <span className="discount-value">{discount.discountPercentage}%</span>
                    </div>
                    
                    <div className="discount-dates">
                      <span className="discount-label">Valid:</span>
                      <span className="discount-value">{discount.startDate} to {discount.endDate}</span>
                    </div>
                    
                    <div className="discount-description">
                      <span className="discount-label">Description:</span>
                      <span className="discount-value">{discount.description}</span>
                    </div>
                  </div>
                  
                  <button className="discount-edit-btn">
                    Edit Discount
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </SuperAdminLayout>
    </PageContainer>
  );
};

export default VendorDiscount;
