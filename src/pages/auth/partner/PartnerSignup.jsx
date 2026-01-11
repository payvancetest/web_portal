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

  /* State variables for the partner page */
  const [fullName, setFullName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState(Array(6).fill(""));
const [otpSent, setOtpSent] = useState(false);
const [otpVerified, setOtpVerified] = useState(false);
const [otpLoading, setOtpLoading] = useState(false);
const [showOtpModal, setShowOtpModal] = useState(false);
const RESEND_TIME = 30;
const [resendTimer, setResendTimer] = useState(0);
const [canResend, setCanResend] = useState(false);

useEffect(() => {
  if (!showOtpModal) return;

  if (resendTimer === 0) {
    setCanResend(true);
    return;
  }

  const timer = setTimeout(() => {
    setResendTimer((prev) => prev - 1);
  }, 1000);

  return () => clearTimeout(timer);
}, [resendTimer, showOtpModal]);

const handleSendOtp = async () => {
  if (!mobileNumber || mobileNumber.length !== 10) {
    toast.error("Enter valid mobile number");
    return;
  }

  try {
    setOtpLoading(true);
    await authServices.otpsend(mobileNumber); // query param
    toast.success("OTP sent successfully");
   setOtpSent(true);
setShowOtpModal(true);
setOtp(Array(6).fill(""));

setResendTimer(RESEND_TIME);
setCanResend(false);

  } catch (error) {
    toast.error(error?.response?.data || "Failed to send OTP");
  } finally {
    setOtpLoading(false);
  }
};

const handleVerifyOtp = async () => {
  const otpValue = otp.join("");

  if (otpValue.length !== 6) {
    toast.error("Enter valid OTP");
    return;
  }

  try {
    setOtpLoading(true);
    await authServices.otpverify({ mobile: mobileNumber, otp: otpValue });
    toast.success("OTP verified successfully");
    setOtpVerified(true);
    setShowOtpModal(false);
  } catch (error) {
    toast.error(error?.response?.data || "Invalid OTP");
  } finally {
    setOtpLoading(false);
  }
};

const handleResendOtp = async () => {
  try {
    setOtpLoading(true);
    await authServices.otpsend(mobileNumber);

    toast.success("OTP resent successfully");

    setOtp(Array(6).fill(""));
    setResendTimer(RESEND_TIME);
    setCanResend(false);

    document.getElementById("otp-0")?.focus();
  } catch (error) {
    toast.error(error?.response?.data || "Failed to resend OTP");
  } finally {
    setOtpLoading(false);
  }
};

const handleOtpChange = (value, index) => {
  if (!/^\d?$/.test(value)) return;

  const newOtp = [...otp];
  newOtp[index] = value;
  setOtp(newOtp);

  if (value && index < 5) {
    document.getElementById(`otp-${index + 1}`)?.focus();
  }
};

const handleOtpKeyDown = (e, index) => {
  if (e.key === "Backspace" && !otp[index] && index > 0) {
    document.getElementById(`otp-${index - 1}`)?.focus();
  }
};

const handleCancelOtp = () => {
  setShowOtpModal(false);
  setOtp(Array(6).fill("")); // clear OTP boxes
};

  /* 
     Handle Partner Signup with the validation for the confirmed password
   */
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
  onClick={handleSendOtp}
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
    onClick={handleVerifyOtp}
    disabled={otpLoading}
  />

 <button
  className={`forgot ${!canResend ? "disabled-link" : ""}`}
  disabled={!canResend || otpLoading}
  onClick={handleResendOtp}
>
  {canResend
    ? "Resend OTP"
    : `Resend OTP in ${resendTimer}s`}
</button>


  <button
    className="forgot"
    onClick={handleCancelOtp}
  >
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
