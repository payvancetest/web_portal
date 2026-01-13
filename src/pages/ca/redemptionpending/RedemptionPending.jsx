/**
 * Copyright: © 2025 Payvance Innovation Pvt. Ltd.
 *
 * Organization: Payvance Innovation Pvt. Ltd.
 *
 * This is unpublished, proprietary, confidential source code of Payvance Innovation Pvt. Ltd.
 * Payvance Innovation Pvt. Ltd. retains all title to and intellectual property rights in these materials.
 *
 **/

/**
 *
 * author                version        date        change description
 * Neha Tembhe           1.0.0         13/01/2026   UI of redemption pending api
 *
 **/
import { useCallback, useMemo, useState } from "react";
import CALayout from "../../../layouts/CALayout";
import PageHeader from "../../../components/common/pageheader/PageHeader";
import { DataTable } from "../../../components/common/table";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../../../theme/LightTheme.css";
import "./RedemptionPending.css";

const RedemptionPending = () => {
  const [tableData, setTableData] = useState({
    content: [],
    totalElements: 0,
    totalPages: 0,
    number: 0,
    size: 10,
  });

  const [loading, setLoading] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);

  /* ---------------------------
     Table columns
  ---------------------------- */
  const columns = useMemo(
    () => [
      {
        field: "referralId",
        headerName: "Referral ID",
      },
      {
        field: "clientName",
        headerName: "Client Name",
      },
      {
        field: "amount",
        headerName: "Amount",
        renderCell: (row) => `₹${row.amount?.toLocaleString()}`,
      },
      {
        field: "earnedDate",
        headerName: "Earned Date",
      },
      {
        field: "status",
        headerName: "Status",
        renderCell: (row) => (
          <span className="status-badge available">Available</span>
        ),
      },
    ],
    []
  );

  /* ---------------------------
     Fetch data
  ---------------------------- */
  const fetchData = useCallback(async ({ page, size }) => {
    try {
      setLoading(true);

      const response = await caRedemptionServices.getAvailableReferrals({
        page,
        size,
      });

      const data = response.data;

      setTableData({
        content: data.content || [],
        totalElements: data.totalElements || 0,
        totalPages: data.totalPages || 0,
        number: data.number || 0,
        size: data.size || 10,
      });
    } catch (error) {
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

  /* ---------------------------
     Selection summary
  ---------------------------- */
  const totalAmount = selectedRows.reduce(
    (sum, row) => sum + (row.amount || 0),
    0
  );

  /* ---------------------------
     Submit redemption
  ---------------------------- */
  const handleSubmitRedemption = async () => {
    const payload = {
      referralIds: selectedRows.map((r) => r.id),
    };

    try {
      await caRedemptionServices.submitRedemption(payload);
      alert("Redemption request submitted successfully");
    } catch (error) {
      alert("Failed to submit redemption request");
    }
  };

  return (
    <CALayout>
      <div className="redemption-content">
        <PageHeader
          title="Redemption"
          subtitle="Select referrals to redeem and submit for approval"
        />

        {/* ---------------------------
            Available Referrals Table
        ---------------------------- */}
        <div className="redemption-table-card">
          <DataTable
            data={tableData}
            columns={columns}
            fetchData={fetchData}
            loading={loading}
            selectableRows
            onSelectionChange={setSelectedRows}
            primaryKeys={["id"]}
          />
        </div>

        {/* ---------------------------
            Redemption Summary
        ---------------------------- */}
        <div className="redemption-summary-card">
          <h3 className="section-title">Redemption Summary</h3>
          <p className="section-subtitle">
            Review your selection before submitting
          </p>

          <div className="summary-row">
            <div>
              <span className="summary-label">Selected Referrals</span>
              <div className="summary-value">{selectedRows.length}</div>
            </div>

            <div>
              <span className="summary-label">Total Amount</span>
              <div className="summary-value">
                ₹{totalAmount.toLocaleString()}
              </div>
            </div>
          </div>

          <button
            className="submit-redemption-btn"
            disabled={selectedRows.length === 0}
            onClick={handleSubmitRedemption}
          >
            <i className="bi bi-send"></i> Submit Redemption Request
          </button>

          <p className="approval-note">
            This redemption request will be sent to Super Admin for approval
          </p>
        </div>
      </div>
    </CALayout>
  );
};

export default RedemptionPending;
