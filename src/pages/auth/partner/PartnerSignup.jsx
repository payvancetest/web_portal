/**
 * Copyright: © 2025 Payvance Innovation Pvt. Ltd.
 *
 * Organization: Payvance Innovation Pvt. Ltd.
 *
 * This is unpublished, proprietary, confidential source code of
 * Payvance Innovation Pvt. Ltd.
 *
 **/

/**
 *
 * author                version        date        change description
 * Neha Tembhe           1.0.0         09/01/2026   Partner with us signup page
 *
 **/

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import InputField from "../../../components/common/inputfield/InputField.jsx";
import Button from "../../../components/common/button/Button.jsx";
import Footer from "../../../components/common/footer/Footer.jsx";
import { useTheme } from "../../../context/ThemeContext.jsx";
import { authServices } from "../../../services/apiService";
import { formConfig } from "../../../config/formConfig.js";
import "./PartnerSignup.css";

const PartnerSignup = () => {
  const { setTheme } = useTheme();
  const navigate = useNavigate();

  /* Set light theme */
  useEffect(() => {
    setTheme("light");
  }, []);

  /* ===============================
     State Variables
     =============================== */
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  /* ===============================
     Handle Partner Signup
     =============================== */
  const handleSignup = async () => {
    if (
      !fullName ||
      !mobileNumber ||
      !email ||
      !password ||
      !confirmPassword
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Confirm Password does not match Password");
      return;
    }

    const payload = {
      name: fullName,
      phone: mobileNumber,
      email: email,
      password: password,
      confirmPassword: confirmPassword,
      signupType: "PARTNER", 
    };

    try {
      const response = await authServices.signup(payload);
      toast.success(
        response?.data || "Partner registered successfully. Please verify email."
      );
      navigate("/signin");
    } catch (error) {
      toast.error(
        error?.response?.data || "Partner signup failed. Please try again."
      );
    }
  };

  /* ===============================
     JSX
     =============================== */
  return (
    <div className="partner-wrapper">
      <div className="partner-card">
        {/* Header */}
        <div className="partner-header">
          <h2>Partner With Us</h2>
          <div className="partner-divider"></div>
          <p>Create your partner account</p>
        </div>

        {/* Form */}
        <div className="partner-form">
          <InputField
            label={formConfig.signin.fullname.label}
            type="text"
            value={fullName}
            classN="large"
            onChange={(e) => setFullName(e.target.value)}
            validationType="NAME"
            max={50}
          />

          <InputField
            label={formConfig.signin.mobileno.label}
            type="tel"
            value={mobileNumber}
            classN="large"
            onChange={(e) => setMobileNumber(e.target.value)}
            validationType="MOBILE"
          />

          <InputField
            label={formConfig.signin.email.label}
            type="email"
            value={email}
            classN="large"
            onChange={(e) => setEmail(e.target.value)}
            validationType="EMAIL"
          />

          <InputField
            label={formConfig.signin.password.label}
            type="password"
            value={password}
            classN="large"
            onChange={(e) => setPassword(e.target.value)}
            validationType="PASSWORD"
          />

          <InputField
            label={formConfig.signin.confirmPassword.label}
            type="password"
            value={confirmPassword}
            classN="large"
            onChange={(e) => setConfirmPassword(e.target.value)}
            validationType="PASSWORD"
          />
        </div>

        {/* Submit */}
        <div className="partner-submit">
          <Button text="Create Partner Account" onClick={handleSignup} />
        </div>

        {/* Footer */}
        <div className="partner-footer">
          <button
            type="button"
            className="back-link"
            onClick={() => navigate("/signin")}
          >
            Back to Sign In
          </button>

          <Footer>PayVance Innovations Private Limited © 2025</Footer>
        </div>
      </div>
    </div>
  );
};

export default PartnerSignup;
