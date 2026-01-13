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
 * Neha Tembhe           1.0.0         13/01/2026   UI of CA dashboard
 *
 **/
import "../../../theme/LightTheme.css";
import "./CADashboard.css";
import CALayout from "../../../layouts/CALayout";

const CADashboard = () => {
  return (
    <CALayout>
      <div className="ca-dashboard-content">
        <div className="ca-dashboard-header">
          <h1 className="ca-dashboard-title">CA Dashboard</h1>
          <p className="ca-dashboard-subtitle">
            Welcome to your Chartered Accountant dashboard!
          </p>
        </div>

        <div className="ca-dashboard-grid">
          <div className="ca-dashboard-card">
            <div className="card-icon">
              <i className="bi bi-file-earmark-text"></i>
            </div>
            <div className="card-content">
              <h3 className="card-title">Total Clients</h3>
              <p className="card-value">324</p>
              <span className="card-change positive">+10.2%</span>
            </div>
          </div>

          <div className="ca-dashboard-card">
            <div className="card-icon">
              <i className="bi bi-currency-rupee"></i>
            </div>
            <div className="card-content">
              <h3 className="card-title">Monthly Earnings</h3>
              <p className="card-value">₹1,25,000</p>
              <span className="card-change positive">+6.8%</span>
            </div>
          </div>

          <div className="ca-dashboard-card">
            <div className="card-icon">
              <i className="bi bi-clipboard-check"></i>
            </div>
            <div className="card-content">
              <h3 className="card-title">Completed Audits</h3>
              <p className="card-value">87</p>
              <span className="card-change positive">+4.3%</span>
            </div>
          </div>

          <div className="ca-dashboard-card">
            <div className="card-icon">
              <i className="bi bi-clock-history"></i>
            </div>
            <div className="card-content">
              <h3 className="card-title">Pending Tasks</h3>
              <p className="card-value">12</p>
              <span className="card-change negative">-1.5%</span>
            </div>
          </div>
        </div>
      </div>
    </CALayout>
  );
};

export default CADashboard;
