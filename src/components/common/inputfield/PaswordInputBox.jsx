import { useState } from "react";
import "./paswordInputBox.css";
import { userFormConfig } from "../../Config/UserFormConfig";
const PaswordInputBox = () => {
  const [password, setPassword] = useState("");
  const [validation, setValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
  });
  const [showBox, setShowBox] = useState(false);
  const [isPasswordVisible] = useState(false);

  const validatePassword = (value) => {
    setPassword(value);

    setValidation({
      length: value.length >= 8,
      uppercase: /[A-Z]/.test(value),
      lowercase: /[a-z]/.test(value),
      number: /[0-9]/.test(value),
      special: /[\W_]/.test(value), // Checks for at least one special character
    });
  };

  return (
    <div className="password-wrapper">
      {/* 🟢 Floating Validation Box */}
      {showBox && (
        <div className="validation-box">
          <ul>
            <li className={validation.lowercase ? "valid" : ""}>
              {validation.lowercase ? "✔" : "⚫"} Lower-case
            </li>
            <li className={validation.uppercase ? "valid" : ""}>
              {validation.uppercase ? "✔" : "⚫"} Upper-case
            </li>
            <li className={validation.number ? "valid" : ""}>
              {validation.number ? "✔" : "⚫"} Number
            </li>
            <li className={validation.special ? "valid" : ""}>
              {validation.special ? "✔" : "⚫"} Special character
            </li>
            <li className={validation.length ? "valid" : ""}>
              {validation.length ? "✔" : "⚫"} More than 8 characters
            </li>
          </ul>
        </div>
      )}

      {/* 🔑 Password Input Field */}
      <div className={`input-container `}>
        <input
          className="InputField-input-field"
          type={isPasswordVisible ? "text" : "password"}
          label={userFormConfig.securitySettings.password.label}
          value={password}
          id="inputId"
          onChange={(e) => validatePassword(e.target.value)}
          onFocus={() => setShowBox(true)}
          onBlur={() => setTimeout(() => setShowBox(false), 500)}
        />
        <label htmlFor="inputId">
          Password
          <span className="required">*</span>
        </label>
      </div>
    </div>
  );
};

export default PaswordInputBox;
