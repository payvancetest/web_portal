import React from "react";
import "./InputField.css";

const InputField = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange
}) => {
  return (
    <div className="input-field">
      <label className="input-label">{label}</label>
      <input
        className="input-control"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
      />
    </div>
  );
};

export default InputField;
