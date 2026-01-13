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
import useOtp from "../../../hooks/useOtp";
import PaswordInputBox from "../../../components/common/inputfield/PaswordInputBox.jsx";

const PartnerSignup = () => {
  const {
  otp,
  otpVerified,
  otpLoading,
  showOtpModal,
  resendTimer,
  canResend,
  sendOtp,
  verifyOtp,
  resendOtp,
  cancelOtp,
  handleOtpChange,
  handleOtpKeyDown,
} = useOtp();
  const { setTheme } = useTheme();
  const navigate = useNavigate();

  /* Set light theme */
  useEffect(() => {
    setTheme("light");
  }, []);

  /* State variables for the partner page */
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  /* 
     Handle Partner Signup with the validation for the confirmed password
   */
const handleSignup = async () => {
  // Check OTP verification first
  if (!otpVerified) {
    toast.error("Please complete OTP verification");
    return;
  }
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
    orgName: "payvance"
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

  /* Return jsx for the partner wrapper */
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

          <div className="partner-otp-row">
          <div className="partner-otp-input">
            <InputField
              label={formConfig.signin.mobileno.label}
              type="tel"
              value={mobileNumber}
              classN="large"
              onChange={(e) => setMobileNumber(e.target.value)}
              validationType="MOBILE"
              disabled={otpVerified}
            />
          </div>

        <div className="partner-otp-btn-wrapper">
          {!otpVerified ? (
          <button
        type="button"
        className="partner-otp-btn"
        onClick={() => sendOtp(mobileNumber)}
        disabled={otpLoading}
      >
        Send OTP
      </button>
          ) : (
            <span className="partner-otp-verified">✔ Verified</span>
          )}
        </div>
      </div>

          <InputField
            label={formConfig.signin.email.label}
            type="email"
            value={email}
            classN="large"
            onChange={(e) => setEmail(e.target.value)}
            validationType="EMAIL"
          />

          <PaswordInputBox
            label={formConfig.signin.password.label}
            type="password"
            value={password}
           onChange={setPassword}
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
        </div> {/*End of the form */}

        {/* Submit */}
        <div className="partner-submit">
          <Button text="Create Partner Account" onClick={handleSignup} disabled={!otpVerified}/>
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
        </div> { /* End of the partner footer page */}
       {showOtpModal && (
      <div className="otp-modal-overlay">
        <div className="otp-modal">
          <h3>Verify OTP</h3>
          <p>Enter the 6-digit OTP sent to</p>
          <strong>+91 {mobileNumber}</strong>

          <div className="otp-box-wrapper">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleOtpChange(e.target.value, index)}
                onKeyDown={(e) => handleOtpKeyDown(e, index)}
                className="otp-box"
              />
            ))}
          </div>

            <div className="otp-actions">
        <Button
        text="Verify OTP"
        onClick={() => verifyOtp(mobileNumber)}
        disabled={otpLoading}
      />
      <button
        className={`forgot ${!canResend ? "disabled-link" : ""}`}
        disabled={!canResend || otpLoading}
        onClick={() => resendOtp(mobileNumber)}
      >
        {canResend
          ? "Resend OTP"
          : `Resend OTP in ${resendTimer}s`}
      </button>
        <button className="forgot" onClick={cancelOtp}>
        Cancel
      </button>
      </div>
          </div>
        </div>
      )}
        </div>  { /* End of the partner card which handled the input fields*/}
          </div>
        );
      };

export default PartnerSignup;
