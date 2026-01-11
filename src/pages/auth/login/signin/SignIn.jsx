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
 * Samidha Lahane        1.0.0         01/01/2026   component created
 * Neha Tembhe           1.0.0         05/01/2026   Integrated signin api
 *
 **/
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { authServices } from "../../../../services/apiService";
import { toast } from "react-toastify";
import Button from "../../../../components/common/button/Button.jsx";
import Checkbox from "../../../../components/common/checkbox/Checkbox.jsx";
import Footer from "../../../../components/common/footer/Footer.jsx";
import InputField from "../../../../components/common/inputfield/InputField.jsx";
import { useTheme } from "../../../../context/ThemeContext.jsx";
import { useNavigate } from 'react-router-dom';
import { formConfig } from "../../../../config/formConfig.js";
import "./SignIn.css";
import { login } from "../../../../redux/slices/authSlice";
import { Link } from "react-router-dom";

const SignIn = () => {
  const { setTheme } = useTheme();

  /* Set theme to light on component mount */
  useEffect(() => {
    setTheme("light");
  }, []);

  
/* State variables for form fields and UI control */
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [remember, setRemember] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [tenantAdminRole, setTenantAdminRole] = useState(null);
  const [isOtpModalOpen, setIsOtpModalOpen] = useState(false);
const [otp, setOtp] = useState(Array(6).fill(""));
const RESEND_TIME = 30;

const [resendTimer, setResendTimer] = useState(0);
const [canResend, setCanResend] = useState(true);

const [otpSent, setOtpSent] = useState(false);
const [otpVerified, setOtpVerified] = useState(false);
const [otpLoading, setOtpLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  /* This useeffect is used for the getting roles from the dropdown
     Set the role tenenet admin
  */
  useEffect(() => {
  const fetchRoles = async () => {
    try {
      const response = await authServices.getRoles();
      const roles = response?.data || [];
      const tenantAdmin = roles.find(
        (role) => role.value === "Tenant Admin"
      );
      setTenantAdminRole(tenantAdmin); 
    } catch {
      toast.error("Failed to fetch roles");
    }
  };
  fetchRoles();
}, []);

useEffect(() => {
  if (!isOtpModalOpen) return;

  if (resendTimer === 0) {
    setCanResend(true);
    return;
  }

  const timer = setTimeout(() => {
    setResendTimer((prev) => prev - 1);
  }, 1000);

  return () => clearTimeout(timer);
}, [resendTimer, isOtpModalOpen]);


const handleSendOtp = async () => {
  if (!mobileNumber || mobileNumber.length !== 10) {
    toast.error("Enter valid mobile number");
    return;
  }

  try {
    setOtpLoading(true);
    await authServices.otpsend(mobileNumber);

    toast.success("OTP sent successfully");

    setOtpSent(true);
    setIsOtpModalOpen(true);
    setOtp(Array(6).fill(""));

    // 🔽 popup resend control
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
    await authServices.otpverify({
  mobile: mobileNumber,
  otp: otpValue,
});
    toast.success("OTP verified successfully");
    setOtpVerified(true);
    setIsOtpModalOpen(false);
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
  if (!/^\d?$/.test(value)) return; // allow only single digit

  const newOtp = [...otp];
  newOtp[index] = value;
  setOtp(newOtp);

  // auto focus next box
  if (value && index < 5) {
    document.getElementById(`otp-${index + 1}`)?.focus();
  }
};

const handleOtpKeyDown = (e, index) => {
  if (e.key === "Backspace" && !otp[index] && index > 0) {
    document.getElementById(`otp-${index - 1}`)?.focus();
  }
};


/* Handle login button click for the sign in form
   if role=2 (tenent admin) then it redirect to the dashboard otherwise profile page
*/
const handleLogin = async () => {
  if (!email || !password) return;
  try {
     const result = await dispatch(
      login({ username: email, password })
    ).unwrap();

    const roleId = result.roleId;
    if (roleId === 2) {
      navigate("/dashboard");
    } else {
      navigate("/profile");
    }
  } catch (error) {
    toast.error(error.response.data || "Login failed. Please try again.");
  }
};


/* Handle signup button click for the sign up form  */
const handleSignup = async () => {
  if (
    !fullName ||
    !email ||
    !password ||
    !mobileNumber ||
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
    email: email,
    password: password,
    phone: mobileNumber,
    role: tenantAdminRole.code, 
  };
  try {
    const response = await authServices.signup(payload);
    toast.success(response.data || "Registered successfully. Verify email.");
    setShowRegister(false);
  } catch (error) {
    toast.error(
      error?.response?.data || "Signup failed. Please try again."
    );
  }
};

/* State to control display of sign up panel */
  const [showRegister, setShowRegister] = useState(false);

/* handle create account button click */
  const handleRegister = () => {
    setShowRegister(true);
  };

/* handle back to sign in button click */
  const handleBackToSignIn = () => setShowRegister(false);
  

  return (
    <div className="signin-wrapper">
      {/* main container for sign in form */}
      <div className={`signin-card ${showRegister ? 'register-active' : ''}`}>
        {/* left side - form fields */}
        <div className="signin-left">
          <div className="welcome-header">
            <h2>Welcome Back!</h2>
            <div className="gradient-line"></div>
          </div>
          <p>Sign in to continue to your account</p>
        
        {/* email input field */}
          <InputField
            label={formConfig.signin.email.label}
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="email"
            validationType="EMAIL"
          />
        
        {/* password input field */}
          <InputField
            label={formConfig.signin.password.label}
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            name="password"
            validationType="EVERYTHING"
          />
        
        {/* remember me and forgot password */}
          <div className="signin-options">
            <Checkbox
              label="Remember me"
              checked={remember}
              onChange={(e) => setRemember(e.target.checked)}
            />
            <button className="forgot" type="button">Forgot password?</button>
          </div>
        
        {/* login button */}
          <div className="signin-submit">
            <Button text="Sign In" onClick={handleLogin} />
          </div>

        {/* footer */}
          <Footer>PayVance Innovations Private Limited © 2025</Footer>
        </div>
        
        {/* right side - welcome (slides left on register) */}
        <div className="signin-right">
          <div className="signin-right-icon" aria-hidden="true"></div>
          {/* on click of register button, show register panel */}
          {!showRegister ? (
            <>
            {/* sign in form */}
              <h2>Hey There!</h2>
              <p>Begin Your Journey With Creating an Account with us.</p>
              <div className="signin-right-action">
                <Button text="Create Account" variant="outline" onClick={handleRegister} />
              </div>
            </>
          ) : (
            <>
            {/* sign up form */}
              <h2>Welcome Back!</h2>
              <p>Already have an account? Sign in to continue.</p>
              <div className="signin-right-action">
                <Button text="Sign In" variant="outline" onClick={handleBackToSignIn} />
              </div>
            </>
          )}
        </div> {/* signin-right end */}

        {/* Sign Up panel (appears on the right when register is active) */}
        <div className="signup-panel">
          {/* signup inner container */}
          <div className="signup-inner">
            {/* welcome header */}
            <div className="welcome-header">
              <h2>Create Account</h2>
              <div className="gradient-line"></div>
              <p>Sign up to continue to your account</p>
            </div>
            {/* welcome header div end */}
            {/* reuable input field component */}
            <InputField 
              label={formConfig.signin.fullname.label}
              type="text" 
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)} 
              name="fullName"
              validationType="NAME"
              max={50}
            />
           <div className="form-group otp-row">
  <div className="otp-input-col">
    <InputField
      label={formConfig.signin.mobileno.label}
      type="tel"
      value={mobileNumber}
      onChange={(e) => setMobileNumber(e.target.value)}
      name="mobileNumber"
      validationType="MOBILE"
      disabled={otpVerified}
    />
  </div>

  <div className="otp-btn-col">
  {!otpVerified ? (
    <button
      type="button"
      className="otp-btn"
      onClick={handleSendOtp}
      disabled={otpLoading}
    >
      Send OTP
    </button>
  ) : (
    <span className="otp-verified">✔ Verified</span>
  )}
</div>

</div>


            <InputField 
              label={formConfig.signin.email.label} 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              name="signupEmail"
              validationType="EMAIL"
            />
            <InputField 
              label={formConfig.signin.password.label} 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              name="signupPassword"
              validationType="PASSWORD"
            />
            <InputField 
              label={formConfig.signin.confirmPassword.label}
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              name="confirmPassword"
              validationType="PASSWORD"
            />         
       
           <div className="signin-divider">
            <span className="line"></span>
            <span className="or-text">Create Account and Start Your Journey</span>
            <span className="line"></span>
          </div>
            
            <div className="signin-submit">
              <Button text="Create Account" onClick={handleSignup} disabled={!otpVerified} />

            </div>
            <div className="signup-back">
              <button type="button" className="forgot" onClick={handleBackToSignIn}>Back to Sign In</button>
              <Footer>PayVance Innovations Private Limited © 2025</Footer> 
              <div className="partner-link">
              <Link to="/partnerwithus" className="forgot">
                Partner with us
              </Link>
            </div>           
            </div>
          </div>
          {/* signup inner container end */}
        </div>
        {/* signup panel end */}
        {isOtpModalOpen && (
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
    onClick={() => setIsOtpModalOpen(false)}
  >
    Cancel
  </button>
</div>


    </div>
  </div>
)}

      </div> {/* signin card end */}
    </div>
    // signin wrapper end
  );
};

export default SignIn;
