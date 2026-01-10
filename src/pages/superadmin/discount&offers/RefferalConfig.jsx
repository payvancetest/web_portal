// src/pages/superadmin/discount&offers/RefferalConfig.jsx
import React, { useState, useCallback } from 'react';
// css file import
import './VenderDiscount.css';
// super admin layout import
import SuperAdminLayout from '../../../layouts/SuperAdminLayout';
// page header import
import PageHeader from '../../../components/common/pageheader/PageHeader';
// data table import
import { DataTable } from '../../../components/common/table';
import { REFERRAL_PROGRAM_COLUMNS } from '../../../config/columnConfig';
// referral program services import
import { referralProgramServices } from '../../../services/apiService';
// pop up import
import PopUp from '../../../components/common/popups/PopUp';
// input field import
import InputField from '../../../components/common/inputfield/InputField';
// option input box import
import OptionInputBox from '../../../components/common/optioninputbox/OptionInputBox';
// Theme CSS
import '../../../theme/LightTheme.css';

// referral config component 
const RefferalConfig = () => {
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

  // Fetch data function - matches Spring Boot API contract
  const fetchData = useCallback(async ({ page, size, sortField, sortOrder, filters }) => {
    try {
      setLoading(true);

      // Since getAllReferrals doesn't support pagination yet, we'll fetch all and paginate locally
      const response = await referralProgramServices.getAllReferrals();
      const allReferrals = response.data || [];

      // Apply search filter if exists
      let filteredReferrals = allReferrals;
      if (filters?.search) {
        filteredReferrals = allReferrals.filter(referral => 
          referral.name.toLowerCase().includes(filters.search.toLowerCase()) ||
          referral.code.toLowerCase().includes(filters.search.toLowerCase())
        );
      }

      // Apply sorting
      if (sortField) {
        filteredReferrals.sort((a, b) => {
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
      const paginatedReferrals = filteredReferrals.slice(startIndex, endIndex);

      setTableData({
        content: paginatedReferrals,
        totalElements: filteredReferrals.length,
        totalPages: Math.ceil(filteredReferrals.length / (size || 10)),
        number: page || 0,
        size: size || 10,
      });

    } catch (error) {
      console.error('Error fetching referral programs:', error);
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

  // function to handle edit referral
  const handleEditReferral = (referral) => {
    console.log('Edit referral:', referral);
    // TODO: Implement edit functionality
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
      // Refresh table data
      fetchData({ page: 0, size: 10 });

    } catch (error) {
      console.error('Create referral error:', error);
      alert('Failed to create referral configuration ❌');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SuperAdminLayout>
      <div className="referral-config-page">
        {/* Page Header Component */}
        <PageHeader
          title="Referral Configuration"
          subtitle="Manage referral codes and offers"
          // button component to create referral
          button={<button className="create-plan-btn" onClick={handleCreateReferral}>Create Referral</button>}
        />

        {/* Data Table */}
        <div className="referral-config-table">
          <DataTable
            data={tableData}
            columns={REFERRAL_PROGRAM_COLUMNS}
            fetchData={fetchData}
            loading={loading}
            basePath="/superadmin/referral-config"
            primaryKeys={['id']}
            showActions={true}
            showEditButton={true}
            showViewButton={false}
            editButtonDisabled={false}
            viewButtonDisabled={false}
            className="referral-config-data-table"
          />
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
  );
};

export default RefferalConfig;