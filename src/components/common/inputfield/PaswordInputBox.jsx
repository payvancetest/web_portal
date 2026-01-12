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
 * Neha Tembhe           1.0.0         10/01/2026   Password model creation
 *
 **/
import { useRef, useState } from "react";
import "./paswordInputBox.css";
import { formConfig } from "../../../config/formConfig.js";

const PaswordInputBox = ({ label, value, onChange }) => {
  const inputRef = useRef(null);
  const [showBox, setShowBox] = useState(false);
  const [boxStyle, setBoxStyle] = useState({});
  const [validation, setValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });

  const validatePassword = (val) => {
    onChange(val); // update parent state
    setValidation({
      length: val.length >= 8,
      uppercase: /[A-Z]/.test(val),
      lowercase: /[a-z]/.test(val),
      number: /[0-9]/.test(val),
      special: /[\W_]/.test(val),
    });
  };

  /* This function handles the width and position of the password box model
     near the password input field.
  */
  const handleFocus = () => {
    if (!inputRef.current) return;
    const rect = inputRef.current.getBoundingClientRect();
    const boxWidth = 220;
    const gap = 12;

    let left = rect.right + gap;
    if (left + boxWidth > window.innerWidth) left = rect.left - boxWidth - gap;

    let top = rect.top;
    if (top + 180 > window.innerHeight) top = window.innerHeight - 200;

    setBoxStyle({ position: "fixed", top, left, zIndex: 999999 });
    setShowBox(true);
  };

  const floating = value && value.length > 0; // label floats if there’s value

  return (
    <div className="password-wrapper">
      {showBox && (
        <div className="validation-box" style={boxStyle}>
          <ul>
            <li className={validation.lowercase ? "valid" : ""}>
              {validation.lowercase ? "✔" : "⚪"} Lower-case
            </li>
            <li className={validation.uppercase ? "valid" : ""}>
              {validation.uppercase ? "✔" : "⚪"} Upper-case
            </li>
            <li className={validation.number ? "valid" : ""}>
              {validation.number ? "✔" : "⚪"} Number
            </li>
            <li className={validation.special ? "valid" : ""}>
              {validation.special ? "✔" : "⚪"} Special character
            </li>
            <li className={validation.length ? "valid" : ""}>
              {validation.length ? "✔" : "⚪"} More than 8 characters
            </li>
          </ul>
        </div>
      )}

      {/* Input + label */}
      <div className={`input-container ${floating ? "floating" : ""}`}>
        <input
          ref={inputRef}
          type="password"
          value={value}
          onChange={(e) => validatePassword(e.target.value)}
          onFocus={handleFocus}
          onBlur={() => setTimeout(() => setShowBox(false), 200)}
          autoComplete="new-password"
        />
        <label>
          {label || formConfig.signin.password.label}
          <span className="required">*</span>
        </label>
      </div>
    </div>
  );
};

export default PaswordInputBox;
