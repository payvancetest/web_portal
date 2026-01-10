// src/pages/superadmin/discount&offers/OfferManagement.jsx
import React, { useState, useCallback } from 'react';
// css file import
import './OfferManagement.css';
// super admin layout import
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
// page header import
import PageHeader from '../../../components/common/pageheader/PageHeader';
// data table import
import { DataTable } from '../../../components/common/table';
import { OFFER_MANAGEMENT_COLUMNS } from '../../../config/columnConfig';
// coupon services import
import { couponServices } from '../../../services/apiService';
// pop up import
import PopUp from '../../../components/common/popups/PopUp';
// input field import
import InputField from '../../../components/common/inputfield/InputField';
// option input box import
import OptionInputBox from '../../../components/common/optioninputbox/OptionInputBox';
// Theme CSS
import '../../../theme/LightTheme.css';

// offer management component 
const OfferManagement = () => {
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

  // Form data for create offer
  const [formData, setFormData] = useState({
    offerCode: '',
    description: '',
    offerType: 'percentage',
    offerValue: '',
    percentageValue: '',
    flatDiscount: '',
    percentageDiscount: '',
    validFrom: '',
    validTo: '',
    maxUses: '',
    status: 'active'
  });

  // Fetch data function - matches Spring Boot API contract
  const fetchData = useCallback(async ({ page, size, sortField, sortOrder, filters }) => {
    try {
      setLoading(true);

      // Since getAllCoupons doesn't support pagination yet, we'll fetch all and paginate locally
      const response = await couponServices.getAllCoupons();
      const allOffers = response.data || [];

      // Apply search filter if exists
      let filteredOffers = allOffers;
      if (filters?.search) {
        filteredOffers = allOffers.filter(offer => 
          offer.code.toLowerCase().includes(filters.search.toLowerCase()) ||
          offer.discountType.toLowerCase().includes(filters.search.toLowerCase())
        );
      }

      // Apply sorting
      if (sortField) {
        filteredOffers.sort((a, b) => {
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
      const paginatedOffers = filteredOffers.slice(startIndex, endIndex);

      setTableData({
        content: paginatedOffers,
        totalElements: filteredOffers.length,
        totalPages: Math.ceil(filteredOffers.length / (size || 10)),
        number: page || 0,
        size: size || 10,
      });

    } catch (error) {
      console.error('Error fetching offers:', error);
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

  // function to handle edit offer
  const handleEditOffer = (offer) => {
    console.log('Edit offer:', offer);
    // TODO: Implement edit functionality
  };

  // function to handle create offer
  const handleCreateOffer = () => {
    setIsCreatePopupOpen(true);
  };

  // function to handle close create popup
  const handleCloseCreatePopup = () => {
    setIsCreatePopupOpen(false);
    setFormData({
      offerCode: '',
      description: '',
      offerType: 'percentage',
      offerValue: '',
      percentageValue: '',
      flatDiscount: '',
      percentageDiscount: '',
      validFrom: '',
      validTo: '',
      maxUses: '',
      status: 'active'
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

    // create payload
    try {
      const payload = {
        id: null, // set id when editing
        code: formData.offerCode,
        discountType: formData.offerType === 'percentage' ? 'PERCENTAGE' : 'FLAT',
        discountPercentage:
          formData.offerType === 'percentage'
            ? Number(formData.percentageDiscount)
            : null,
        discountValue:
          formData.offerType === 'flat'
            ? Number(formData.flatDiscount)
            : null,
        currency: "INR",
        validFrom: formData.validFrom,
        validTo: formData.validTo,
        maxUses: Number(formData.maxUses),
        discription: formData.description,
        status: formData.status.toUpperCase()
      };

      console.log("Coupon Payload:", payload);

      await couponServices.upsertCoupon(payload);

      alert('Offer created successfully ✅');
      handleCloseCreatePopup();
      // Refresh table data
      fetchData({ page: 0, size: 10 });

    } catch (error) {
      console.error('Create offer error:', error);
      alert('Failed to create offer ❌');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SuperAdminLayout>
      <div className="offer-management-page">
        {/* Page Header Component */}
        <PageHeader
          title="Offer Management"
          subtitle="Manage special offers and promotions"
          // button component to create offer
          button={<button className="create-plan-btn" onClick={handleCreateOffer}>Create Offer</button>}
        />

        {/* Data Table */}
        <div className="offer-management-table">
          <DataTable
            data={tableData}
            columns={OFFER_MANAGEMENT_COLUMNS}
            fetchData={fetchData}
            loading={loading}
            basePath="/superadmin/offer-management"
            primaryKeys={['id']}
            showActions={true}
            showEditButton={true}
            showViewButton={false}
            editButtonDisabled={false}
            viewButtonDisabled={false}
            className="offer-management-data-table"
          />
        </div>
      </div>

      {/* // offer create popup div start */}
      <PopUp
        isOpen={isCreatePopupOpen}
        onClose={handleCloseCreatePopup}
        title="Create Offer"
        // added subtitle to popup
        subtitle="Configure offer settings and offers"
        size="large"
      >
        {/* create offer form div start */}
        <div className="create-plan-form">
          <div className="form-table">
            <div className="form-row">
              <InputField
                label="Offer Code"
                name="offerCode"
                value={formData.offerCode}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
                placeholder="TECH20"
              />
              <InputField
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                validationType="EVERYTHING"
                required
                classN="large"
                placeholder="Special offer for tech solutions"
              />
            </div>
            <div className="form-row">
              <OptionInputBox
                label="Discount Type"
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
              {formData.offerType === 'percentage' ? (
                <InputField
                  label="Discount Percentage "
                  name="percentageDiscount"
                  value={formData.percentageDiscount}
                  onChange={handleInputChange}
                  validationType="PERCENTAGE"
                  required
                  classN="large"
                  placeholder="20%"
                />
              ) : (
                <InputField
                  label="Flat Discount"
                  name="flatDiscount"
                  value={formData.flatDiscount}
                  onChange={handleInputChange}
                  validationType="AMOUNT"
                  required
                  classN="large"
                  placeholder="500"
                />
              )}
            </div>
            <div className="form-row">
              <InputField
                label="Valid From"
                name="validFrom"
                value={formData.validFrom}
                onChange={handleInputChange}
                validationType="DATE"
                required
                classN="large"
                placeholder="2024-01-01"
              />
              <InputField
                label="Valid To"
                name="validTo"
                value={formData.validTo}
                onChange={handleInputChange}
                validationType="DATE"
                required
                classN="large"
                placeholder="2024-12-31"
              />
            </div>
            <div className="form-row">
              <InputField
                label="Max Users"
                name="maxUses"
                value={formData.maxUses}
                onChange={handleInputChange}
                validationType="NUMBER"
                required
                classN="large"
                placeholder="100"
              />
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
  );
};

export default OfferManagement;