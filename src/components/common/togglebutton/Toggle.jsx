import React from 'react';
// import the css file
import './Toggle.css';

// Toggle component for switching between two states
const Toggle = ({ 
  isOn, 
  onToggle, 
  labelOn, 
  labelOff, 
  disabled = false,
  size = 'medium' // small, medium, large
}) => {
    // return the toggle component
  return (
    // toggle container with size class
    <div className={`toggle-container toggle-${size}`}>
      {/* toggle label */}
      <span className="toggle-label">
        {isOn ? labelOn : labelOff}
      </span>
      {/* toggle button */}
      <button
        type="button"
        className={`toggle-button ${isOn ? 'toggle-on' : 'toggle-off'} ${disabled ? 'toggle-disabled' : ''}`}
        onClick={() => !disabled && onToggle(!isOn)}
        disabled={disabled}
      >
        <span className="toggle-thumb" />
      </button> 
      {/* end of toggle */}
    </div>
    // end of toggle container
  );
};

export default Toggle;