import React from "react";
import "./DashboardCard.css";

/**
 * Reusable DashboardCard component
 * Used for displaying metric cards on dashboard
 */
const DashboardCard = ({
  icon,              // Bootstrap icon class (e.g., "bi bi-people")
  title,             // Card title (e.g., "Total Users")
  value,             // Main value (e.g., "1,234")
  change,            // Change percentage (e.g., "+12.5%")
  changeType = "positive", // "positive" or "negative"
}) => {
  return (
    <div className="dashboard-card">
      <div className="card-icon">
        <i className={icon}></i>
      </div>
      <div className="card-content">
        <h3 className="card-title">{title}</h3>
        <p className="card-value">{value}</p>
        <span className={`card-change ${changeType}`}>{change}</span>
      </div>
    </div>
  );
};

export default DashboardCard;
