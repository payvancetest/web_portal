import React from "react";
import "./Footer.css";
/**
 * Footer component
 * Used to display footer text or custom content
 */
const Footer = ({ text, children }) => {
  // Prefer children content if provided,
  const content = children ?? text;
  // Footer container
  return <div className="footer">{content}</div>;
};

export default Footer;
