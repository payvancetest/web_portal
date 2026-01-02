import React from "react";
import "./Button.css";

// reusable button component
const Button = ({ text, onClick, type = "button", variant = "primary" }) => {
  return (
    <button
      className={`btn btn-${variant}`}
      type={type}
      onClick={onClick}
    >
      {text}
    </button>
  );
};

export default Button;
