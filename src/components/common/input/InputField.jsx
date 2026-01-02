import React, { useId } from "react";
import "./InputField.css";

/**
 * Reusable InputField component
 * Supports floating label pattern and accessibility
 */
const InputField = ({
  label,           
  type = "text",   
  value,           
  onChange,        
  id,              
}) => {
  // Generate a  ID for accessibility
  const autoId = useId();
  const fieldId = id || autoId;

  return (
    <div className="input-field floating">
      <div className="input-wrapper">
        
        {/* Input element */}
        <input
          id={fieldId}
          className="input-control"
          type={type}
          placeholder=" "   // Needed to trigger floating label behavior
          value={value}
          onChange={onChange}
        />

        {/* Floating label linked to input via htmlFor */}
        <label
          className="float-label"
          htmlFor={fieldId}
        >
          {label}
        </label>

      </div>
    </div>
  );
};

export default InputField;
