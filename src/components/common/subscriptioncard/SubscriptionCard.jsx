// src/components/common/subscriptioncard/SubscriptionCard.jsx
import React from 'react';
import './SubscriptionCard.css';

const SubscriptionCard = ({ 
  plan, 
  onEdit 
}) => {
  const {
    id,
    name,
    subtitle,
    status,
    price,
    period,
    stats,
    features
  } = plan;

  return (
    <div className="subscription-card">
      <div className="subscription-card-header">
        <div>
          <h3 className="subscription-card-name">{name}</h3>
          <p className="subscription-card-desc">{subtitle}</p>
        </div>
        <span className="subscription-status-badge">{status}</span>
      </div>

      <div className="subscription-card-pricing">
        <h2 className="subscription-card-price">₹{price}</h2>
        <p className="subscription-card-period">{period}</p>
      </div>

      <div className="subscription-card-stats">
        <div className="subscription-stat-item">
          <span className="subscription-stat-label">CODE</span>
          <span className="subscription-stat-value">{stats.code}</span>
        </div>
        <div className="subscription-stat-item">
          <span className="subscription-stat-label">SUBSCRIBERS</span>
          <span className="subscription-stat-value">{stats.subscribers}</span>
        </div>
        <div className="subscription-stat-item">
          <span className="subscription-stat-label">REVENUE</span>
          <span className="subscription-stat-value">{stats.revenue}</span>
        </div>
      </div>

      <div className="subscription-card-features">
        <span className="subscription-features-label">FEATURES</span>
        <ul className="subscription-features-list">
          {features.map((feature, idx) => (
            <li key={idx} className="subscription-feature-item">
              <i className="bi bi-check2"></i> {feature}
            </li>
          ))}
        </ul>
      </div>

      <button 
        className="subscription-edit-btn" 
        onClick={() => onEdit && onEdit(plan)}
      >
        Edit Plan
      </button>
    </div>
  );
};

export default SubscriptionCard;