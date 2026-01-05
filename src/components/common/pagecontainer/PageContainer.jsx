// In src/components/common/pagecontainer/PageContainer.jsx
import React from 'react';
import './PageContainer.css';;

const PageContainer = ({ children, className = '' }) => {
  return (
    <div className={`page-container ${className}`}>
      {children}
    </div>
  );
};

export default PageContainer;