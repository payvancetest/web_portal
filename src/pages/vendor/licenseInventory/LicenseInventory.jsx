import React, { useCallback } from 'react';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import VendorLayout from '../../../layouts/VendorLayout';
import { DataTable } from '../../../components/Table';
import { LICENSE_BATCH_COLUMNS } from '../../../config/columnConfig';
import { vendorLicenseServices } from '../../../services/apiService';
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
          <div className="license-inventory-header">
            <h1 className="license-inventory-title">License Batches</h1>
            <p className="license-inventory-subtitle">Manage your license batch requests</p>
          </div>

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
        </div>
      </VendorLayout>
    </PageContainer>
  );
};

export default LicenseInventory;