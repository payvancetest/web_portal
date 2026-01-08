import React, { useCallback } from 'react';
import PageContainer from '../../../components/common/pagecontainer/PageContainer';
import VendorLayout from '../../../layouts/VendorLayout';
import { DataTable } from '../../../components/Table';
import { LICENSE_COLUMNS } from '../../../config/columnConfig';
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
      
      // Build query parameters for Spring Boot API
      const params = new URLSearchParams({
        page: page.toString(),
        size: size.toString(),
        sortField: sortField || 'id',
        sortOrder: sortOrder || 'asc',
        ...(filters?.search && { search: filters.search }),
      });
      
      // TODO: Replace with actual Spring Boot API call
      // const response = await fetch(`/api/licenses?${params}`);
      // const data = await response.json();
      
      // Mock Spring Boot Page<T> response format
      const mockData = {
        content: [
          {
            id: 1,
            licenseKey: 'LIC-2024-001',
            productName: 'Enterprise Suite',
            clientName: 'Acme Corporation',
            quantity: 100,
            amount: 15000.00,
            issuedDate: '2024-01-15T10:30:00Z',
            expiryDate: '2025-01-15T10:30:00Z',
            status: 'Active',
          },
          {
            id: 2,
            licenseKey: 'LIC-2024-002',
            productName: 'Professional Edition',
            clientName: 'Tech Solutions Ltd',
            quantity: 50,
            amount: 7500.00,
            issuedDate: '2024-02-20T14:20:00Z',
            expiryDate: '2025-02-20T14:20:00Z',
            status: 'Active',
          },
          {
            id: 3,
            licenseKey: 'LIC-2024-003',
            productName: 'Starter Package',
            clientName: 'Startup Inc',
            quantity: 25,
            amount: 2500.00,
            issuedDate: '2024-03-10T09:15:00Z',
            expiryDate: '2025-03-10T09:15:00Z',
            status: 'Expired',
          },
        ],
        totalElements: 3,
        totalPages: 1,
        number: page,
        size: size,
      };
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setTableData(mockData);
      
    } catch (error) {
      console.error('Error fetching license data:', error);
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
            <h1 className="license-inventory-title">License Inventory</h1>
            <p className="license-inventory-subtitle">Manage your licence batch requests</p>
          </div>

          <div className="license-inventory-table">
            <DataTable
              data={tableData}
              columns={LICENSE_COLUMNS}
              fetchData={fetchData}
              loading={loading}
              basePath="/vendor/license-inventory"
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