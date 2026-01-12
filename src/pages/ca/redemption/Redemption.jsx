// src/pages/redemption/Redemption.jsx
import React, { useCallback, useState } from 'react';
import VendorLayout from '../../../layouts/VendorLayout';
import PageHeader from '../../../components/common/pageheader/PageHeader';
import { DataTable } from '../../../components/common/table';
import './Redemption.css';
import CALayout from '../../../layouts/CALayout';

const Redemption = () => {
  const [loading, setLoading] = useState(false);

  const [tableData, setTableData] = useState({
    content: [
      {
        id: 'REF001',
        clientName: 'ABC Corp',
        amount: 5000,
        earnedDate: '2024-01-15',
        status: 'Available',
      },
      {
        id: 'REF002',
        clientName: 'XYZ Ltd',
        amount: 7500,
        earnedDate: '2024-01-18',
        status: 'Available',
      },
      {
        id: 'REF003',
        clientName: 'Tech Solutions',
        amount: 6000,
        earnedDate: '2024-01-20',
        status: 'Available',
      },
    ],
    totalElements: 3,
    totalPages: 1,
    number: 0,
    size: 10,
  });

  const columns = [
    {
      field: 'id',
      header: 'Referral ID',
    },
    {
      field: 'clientName',
      header: 'Client Name',
    },
    {
      field: 'amount',
      header: 'Amount',
      body: (row) => `₹${row.amount.toLocaleString()}`,
    },
    {
      field: 'earnedDate',
      header: 'Earned Date',
    },
    {
      field: 'status',
      header: 'Status',
      body: () => <span className="status available">Available</span>,
    },
  ];

  const fetchData = useCallback(async () => {
    setLoading(false);
  }, []);

  return (
    <CALayout>
      <div className="redemption-page">
        <PageHeader
          title="Redemption"
          subtitle="Select referrals to redeem"
        />

        <div className="redemption-card">
          <DataTable
            data={tableData}
            columns={columns}
            loading={loading}
            fetchData={fetchData}
            selection
            selectionMode="checkbox"
          />
        </div>
      </div>
    </CALayout>
  );
};

export default Redemption;
