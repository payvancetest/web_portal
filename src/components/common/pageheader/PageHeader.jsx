// src/components/common/pageheader/PageHeader.jsx
import React from 'react';
import './PageHeader.css';

const PageHeader = ({ title, subtitle, button }) => {
  return (
    <div className="page-header">
      <div className="page-header-content">
        <div className="page-header-text">
          <h1 className="page-header-title">{title}</h1>
          <p className="page-header-subtitle">{subtitle}</p>
        </div>
        {button && (
          <div className="page-header-action">
            {button}
          </div>
        )}
      </div>
    </div>
  );
};

export default PageHeader;
