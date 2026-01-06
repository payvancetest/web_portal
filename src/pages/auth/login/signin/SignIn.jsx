import React, { useState, useEffect } from "react";

// Common reusable UI components
import InputField from "../../../../components/common/inputfield/InputField.jsx";
import Button from "../../../../components/common/button/Button.jsx";
import Checkbox from "../../../../components/common/checkbox/Checkbox.jsx";
import Footer from "../../../../components/common/footer/Footer.jsx";

// Theme context for setting theme while signing in
import { useTheme } from "../../../../context/ThemeContext.jsx";
// React Router components for routing
import { useNavigate } from 'react-router-dom';

// Page-specific styles
import "./SignIn.css";

const SignIn = () => {

  // Set theme default for this page
  const { setTheme } = useTheme();

  useEffect(() => {
    setTheme("light");
  }, []);
  
  // State to store user email input
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [fullName, setFullName] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  // State to manage "Remember me" checkbox
  const [remember, setRemember] = useState(false);
  const [type, setType] = useState("");

  // React Router navigation hook
  const navigate = useNavigate();

  // handle click for login which navigate to the dashboard
  const handleLogin = () => {
     navigate('/dashboard');
  };

  // Sliding interaction: controls whether Sign Up panel is shown
  const [showRegister, setShowRegister] = useState(false);

  // handle register button click: trigger sliding animation
  const handleRegister = () => {
    setShowRegister(true);
  };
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
            label="Email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            name="email"
            validationType="EMAIL"
          />
        
        {/* password input field */}
          <InputField
            label="Password"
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
              label="Full Name" 
              type="text" 
              value={fullName} 
              onChange={(e) => setFullName(e.target.value)} 
              placeholder="Enter your full name"
              name="fullName"
              validationType="NAME"
            />
            <InputField 
              label="Mobile Number" 
              type="tel" 
              value={mobileNumber} 
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="Enter your mobile number"
              name="mobileNumber"
              validationType="MOBILE"
            />
            <InputField 
              label="Email" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter your email"
              name="signupEmail"
              validationType="EMAIL"
            />
            <InputField 
              label="Password" 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)}
              name="signupPassword"
              validationType="PASSWORD"
            />
            <div className="form-group">
              <label className="form-label"></label>
              <select 
                className="form-select"
                value={type} 
                onChange={(e) => setType(e.target.value)}
              >
                <option value="">Select Type</option>
                <option value="ca">CA</option>
                <option value="superadmin">Superadmin</option>
                <option value="vendor">Vendor</option>
              </select>
            </div>
            <div className="signin-divider">
            <span className="line"></span>
            <span className="or-text">Create Account and Start Your Journey</span>
            <span className="line"></span>
          </div>
            
            <div className="signin-submit">
              <Button text="Create Account" onClick={() => { /* hook signup later */ }} />
            </div>
            <div className="signup-back">
              <button type="button" className="forgot" onClick={handleBackToSignIn}>Back to Sign In</button>
              <Footer>PayVance Innovations Private Limited © 2025</Footer>  
            </div>
          </div>
          {/* signup inner container end */}
        </div>
        {/* signup panel end */}
      </div> {/* signin card end */}
    </div>
    // signin wrapper end
  );
};

export default SignIn;
