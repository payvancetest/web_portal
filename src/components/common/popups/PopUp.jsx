// src/components/common/popups/PopUp.jsx
import React from 'react';
import './PopUp.css';

const PopUp = ({ 
  isOpen, 
  onClose, 
  children,
  title,
  showCloseButton = true,
  closeOnBackdropClick = true,
  size = 'medium' // small, medium, large
}) => {
  if (!isOpen) return null;

  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose();
    }
  };
// Function in the PopUp component is used to dynamically apply different CSS classes based on the size
// Returns the appropriate CSS 
// Size logic is centralized in one function
  const getSizeClass = () => {
    switch (size) {
      case 'small':
        return 'popup-small';
      case 'large':
        return 'popup-large';
      default:
        return 'popup-medium';
    }
  };

  return (
    <div className="popup-overlay" onClick={handleBackdropClick}>
      <div className={`popup-container ${getSizeClass()}`}>
        {title && (
          <div className="popup-header">
            <h3 className="popup-title">{title}</h3>
            {showCloseButton && (
              <button 
                className="popup-close-btn" 
                onClick={onClose}
                aria-label="Close popup"
              >
                ×
              </button>
            )}
          </div>
        )}
        
        <div className="popup-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default PopUp;