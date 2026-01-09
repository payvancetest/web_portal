import React, { useCallback } from 'react';
import './LicenseInventory.css';
import VendorLayout from '../../../layouts/VendorLayout';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import { DataTable } from '../../../components/common/table';
import { LICENSE_BATCH_COLUMNS } from '../../../config/columnConfig';
import { vendorLicenseServices } from '../../../services/apiService';
import PageHeader from '../../../components/common/pageheader/PageHeader';
import PopUp from '../../../components/common/popups/PopUp';
import InputField from '../../../components/common/inputfield/InputField';
import OptionInputBox from '../../../components/common/optioninputbox/OptionInputBox';
// Theme CSS
import '../../../theme/LightTheme.css';
import './LicenseInventory.css';

const LicenseInventory = () => {
  // State for table data
  const [tableData, setTableData] = React.useState({
    content: [],
    totalElements: 0,
    totalPages: 0,
    number: 0,
    size: 10,
  });
  const [loading, setLoading] = React.useState(false);

  // State for create popup
  const [isCreatePopupOpen, setIsCreatePopupOpen] = React.useState(false);
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  // Form data for create license batch
  const [formData, setFormData] = React.useState({
    softwareType: '',
    planId: '',
    batchSize: '',
    basePrice: '',
    discountValue: '',
    costPrice: '',
    status: 'Pending payment',
  });

  // State for dropdown options
  const [softwareTypeOptions, setSoftwareTypeOptions] = React.useState([
    { code: 'tally', value: 'Tally' },
  ]);
  const [planOptions, setPlanOptions] = React.useState([]);

  // Handle create license batch
  const handleCreateLicenseBatch = () => {
    setIsCreatePopupOpen(true);
  };

  // Handle close create popup
  const handleCloseCreatePopup = () => {
    setIsCreatePopupOpen(false);
  };

  // Handle input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle submit create license batch
  const handleSubmitCreateLicenseBatch = async () => {
    setIsSubmitting(true);

    try {
      const payload = {
        softwareType: formData.softwareType,
        planId: formData.planId,
        batchSize: formData.batchSize,
        basePrice: formData.basePrice,
        discountValue: formData.discountValue,
        costPrice: formData.costPrice,
        status: formData.status,
      };

      // Call API to create license batch
      const response = await vendorLicenseServices.createBatch(payload);

      // Close popup and reset form
      setIsCreatePopupOpen(false);
      setFormData({
        softwareType: '',
        planId: '',
        batchSize: '',
        basePrice: '',
        discountValue: '',
        costPrice: '',
        status: 'Pending payment',
      });

      // Refresh table data
      fetchData({ page: 0, size: 10 });

    } catch (error) {
      console.error('Error creating license batch:', error);
      // TODO: Add error handling with toast notifications
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fetch data function - matches Spring Boot API contract
  const fetchData = useCallback(async ({ page, size, sortField, sortOrder, filters }) => {
    try {
      setLoading(true);
      
      // Map table parameters to API parameters
      const apiParams = {
        page: page || 0,
        size: size || 10,
        sortBy: sortField || 'createdAt',
        sortDir: sortOrder || 'desc',
        // Add filter parameters
        ...(filters?.search && { status: filters.search }), // Map search to status filter
        // TODO: Add other filters as needed
        // vendorId: getCurrentVendorId(),
        // planId: filters?.planId,
        // startDate: filters?.startDate,
        // endDate: filters?.endDate,
      };
      
      // Call Spring Boot API
      const response = await vendorLicenseServices.getLicenseBatches(apiParams);
      const data = response.data;
      
      setTableData({
        content: data.content || [],
        totalElements: data.totalElements || 0,
        totalPages: data.totalPages || 0,
        number: data.number || 0,
        size: data.size || 10,
      });
      
    } catch (error) {
      console.error('Error fetching license batches:', error);
      // Handle error response
      const errorMessage = error.response?.data?.message || error.message || 'Failed to fetch license batches';
      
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

  return (
    <PageContainer>
      <VendorLayout>
        <div className="license-inventory-content">
          <PageHeader 
            title="License Batches"
            subtitle="Manage your license batch requests"
            button={<button className="create-plan-btn" onClick={handleCreateLicenseBatch}>Create License Batch</button>}
          />

          <div className="license-inventory-table">
            <DataTable
              data={tableData}
              columns={LICENSE_BATCH_COLUMNS}
              fetchData={fetchData}
              loading={loading}
              basePath="/vendor/license-batches"
              primaryKeys={['id']}
              showActions={true}
              showEditButton={true}
              showViewButton={true}
              editButtonDisabled={false}
              viewButtonDisabled={false}
              className="license-table"
            />
          </div>

          {/* Create License Batch Popup */}
          <PopUp
            isOpen={isCreatePopupOpen}
            onClose={handleCloseCreatePopup}
            title="Create New License Batch"
            size="large"
          >
            <div className="create-plan-form">
              <div className="form-row">
                {/* Software Type Dropdown */}
                <OptionInputBox
                  label="Software Type"
                  name="softwareType"
                  value={formData.softwareType}
                  onChange={handleInputChange}
                  options={softwareTypeOptions}
                  required
                  classN="large"
                />
              </div>

              <div className="form-row">
                {/* Plan Dropdown */}
                <OptionInputBox
                  label="Plan"
                  name="planId"
                  value={formData.planId}
                  onChange={handleInputChange}
                  options={planOptions}
                  required
                  classN="large"
                />
              </div>

              <div className="form-row">
                {/* Batch Size */}
                <InputField
                  label="Batch Size"
                  name="batchSize"
                  value={formData.batchSize}
                  onChange={handleInputChange}
                  validationType="NUMBER"
                  required
                  classN="large"
                />
              </div>

              <div className="form-row">
                {/* Base Price */}
                <InputField
                  label="Base Price (INR)"
                  name="basePrice"
                  value={formData.basePrice}
                  onChange={handleInputChange}
                  validationType="NUMBER"
                  required
                  classN="large"
                />
              </div>

              <div className="form-row">
                {/* Discount Value */}
                <InputField
                  label="Discount Value (%)"
                  name="discountValue"
                  value={formData.discountValue}
                  onChange={handleInputChange}
                  validationType="NUMBER"
                  required
                  classN="large"
                />
              </div>

              <div className="form-row">
                {/* Cost Price */}
                <InputField
                  label="Cost Price (INR)"
                  name="costPrice"
                  value={formData.costPrice}
                  onChange={handleInputChange}
                  validationType="NUMBER"
                  required
                  classN="large"
                />
              </div>

              <div className="form-row">
                {/* Status */}
                <OptionInputBox
                  label="Status"
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  options={[
                    { code: 'Pending payment', value: 'Pending payment' },
                    { code: 'pending', value: 'Pending' },
                    { code: 'Approved', value: 'Approved' },
                    { code: 'Rejected', value: 'Rejected' },
                  ]}
                  required
                  classN="large"
                />
              </div>

              <div className="form-actions">
                <button
                  className="btn-full btn-primary"
                  onClick={handleSubmitCreateLicenseBatch}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Creating...' : 'Create License Batch'}
                </button>
              </div>
            </div>
          </PopUp>
        </div>
      </VendorLayout>
    </PageContainer>
  );
};

export default LicenseInventory;