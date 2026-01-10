// src/pages/superadmin/discount&offers/VendorDiscount.jsx
import React, { useState, useCallback } from 'react';
// css file import
import './VenderDiscount.css';
// super admin layout import
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
// page header import
import PageHeader from '../../../components/common/pageheader/PageHeader';
// data table import
import { DataTable } from '../../../components/common/table';
import { VENDOR_DISCOUNT_COLUMNS } from '../../../config/columnConfig';
// vendor discount services import
import { vendorDiscountServices } from '../../../services/apiService';
// pop up import
import PopUp from '../../../components/common/popups/PopUp';
// input field import
import InputField from '../../../components/common/inputfield/InputField';
// option input box import
import OptionInputBox from '../../../components/common/optioninputbox/OptionInputBox';
// Theme CSS
import '../../../theme/LightTheme.css';



// vendor discount component 
const VendorDiscount = () => {
  // State for table data
  const [tableData, setTableData] = useState({
    content: [],
    totalElements: 0,
    totalPages: 0,
    number: 0,
    size: 10,
  });
  const [loading, setLoading] = useState(false);
  const [isCreatePopupOpen, setIsCreatePopupOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form data for create discount
  const [formData, setFormData] = useState({
    discountType: 'percentage',
    discountValue: '',
    percentageValue: ''
  });

  // Fetch data function - matches Spring Boot API contract
  const fetchData = useCallback(async ({ page, size, sortField, sortOrder, filters }) => {
    try {
      setLoading(true);

      // Since getAllDiscounts doesn't support pagination yet, we'll fetch all and paginate locally
      const response = await vendorDiscountServices.getAllDiscounts();
      const allDiscounts = response.data || [];

      // Apply search filter if exists
      let filteredDiscounts = allDiscounts;
      if (filters?.search) {
        filteredDiscounts = allDiscounts.filter(discount => 
          discount.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          discount.type.toLowerCase().includes(filters.search.toLowerCase())
        );
      }

      // Apply sorting
      if (sortField) {
        filteredDiscounts.sort((a, b) => {
          let aVal = a[sortField];
          let bVal = b[sortField];
          
          if (typeof aVal === 'string') aVal = aVal.toLowerCase();
          if (typeof bVal === 'string') bVal = bVal.toLowerCase();
          
          if (sortOrder === 'desc') {
            return aVal > bVal ? -1 : aVal < bVal ? 1 : 0;
          }
          return aVal > bVal ? 1 : aVal < bVal ? -1 : 0;
        });
      }

      // Apply pagination
      const startIndex = (page || 0) * (size || 10);
      const endIndex = startIndex + (size || 10);
      const paginatedDiscounts = filteredDiscounts.slice(startIndex, endIndex);

      setTableData({
        content: paginatedDiscounts,
        totalElements: filteredDiscounts.length,
        totalPages: Math.ceil(filteredDiscounts.length / (size || 10)),
        number: page || 0,
        size: size || 10,
      });

    } catch (error) {
      console.error('Error fetching vendor discounts:', error);
      setTableData({
        content: [],
        totalElements: 0,
        totalPages: 0,
        number: 0,
        size: 10,
      });
    } finally {
      setLoading(false);
    }
  }, []);


  // function to handle edit discount
  const handleEditDiscount = (discount) => {
    console.log('Edit discount:', discount);
    // TODO: Implement edit functionality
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
      // Refresh table data
      fetchData({ page: 0, size: 10 });

    } catch (error) {
      console.error('Create discount error:', error);
      alert('Failed to create vendor discount ❌');
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <SuperAdminLayout>
      <div className="vendor-discount-page">
        {/* Page Header Component */}

        <PageHeader
          title="Vendor Discounts"
          subtitle="Manage vendor discount codes and offers"
          // button component to create discount
          button={<button className="create-plan-btn" onClick={handleCreateDiscount}>Create Discount</button>}
        />

        {/* Data Table */}
        <div className="vendor-discount-table">
          <DataTable
            data={tableData}
            columns={VENDOR_DISCOUNT_COLUMNS}
            fetchData={fetchData}
            loading={loading}
            basePath="/superadmin/vendor-discounts"
            primaryKeys={['id']}
            showActions={true}
            showEditButton={true}
            showViewButton={false}
            editButtonDisabled={false}
            viewButtonDisabled={false}
            className="vendor-discount-data-table"
          />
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
  );
};

export default VendorDiscount;
