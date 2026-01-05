import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "../../../../redux/slices/authSlice";
import { authServices } from "../../../../services/apiService";

// Common reusable UI components
import InputField from "../../../../components/common/input/InputField.jsx";
import Button from "../../../../components/common/button/Button.jsx";
import Checkbox from "../../../../components/common/checkbox/Checkbox.jsx";
import Footer from "../../../../components/common/footer/Footer.jsx";

// React Router components forrouting
import { useNavigate } from 'react-router-dom';

// Page-specific styles
import "./SignIn.css";


const SignIn = () => {
  // State to store user email input
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [roles, setRoles] = useState([]);
  const [type, setType] = useState(""); // this will store `code`
  const [fullName, setFullName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  // State to manage "Remember me" checkbox
  const [remember, setRemember] = useState(false);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);


  // React Router navigation hook
  const navigate = useNavigate();

useEffect(() => {
  const fetchRoles = async () => {
    try {
      const response = await authServices.getRoles();
      setRoles(response?.data || []);
    } catch (error) {
      console.error("Failed to fetch roles:", error);
    }
  };
  fetchRoles();
}, []);

  const handleLogin = async () => {
  if (!email || !password) return;

  try {
   

    const response = await authServices.login(email, password); // <-- call service
    
    // redirect if needed
    navigate(response.data.redirectUrl || "/dashboard");
  } catch (err) {
    console.error("Login failed:", err);
  }
};

const handleSignup = async () => {
  if (
    !fullName ||
    !email ||
    !password ||
    !mobileNumber ||
    !organizationName ||
    !type
  ) {
    alert("Please fill all required fields");
    return;
  }

  const payload = {
    name: fullName,         
    email: email,
    password: password,
    phone: mobileNumber,     
    orgName: organizationName, 
    role: type,              
  };

  try {
    const response = await authServices.signup(payload);

    console.log("Signup success:", response.data);

    alert("Account created successfully. Please sign in.");

    // Go back to sign-in view
    setShowRegister(false);

    // Optional: clear form
    setFullName("");
    setEmail("");
    setPassword("");
    setMobileNumber("");
    setOrganizationName("");
    setType("");

  } catch (error) {
    console.error("Signup failed:", error);

    alert(
      error?.response?.data?.message ||
      "Signup failed. Please try again."
    );
  }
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
          />
        
        {/* password input field */}
          <InputField
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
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
            />
            <InputField 
              label="Mobile Number" 
              type="tel" 
              value={mobileNumber} 
              onChange={(e) => setMobileNumber(e.target.value)}
              placeholder="Enter your mobile number"
            />
             <InputField 
              label="Organization Name" 
              type="tel" 
              value={organizationName} 
              onChange={(e) => setOrganizationName(e.target.value)}
              placeholder="Enter your organization name"
            />
            <InputField 
              label="Email" 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Enter your email"
            />
            <InputField label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <div className="form-group">
              

              <select
                className="form-select"
                value={type}
                onChange={(e) => setType(Number(e.target.value))}
              >
                <option value="">Select Role</option>

                {roles.map((role) => (
                  <option key={role.code} value={role.code}>
                    {role.value}
                  </option>
                ))}
              </select>
            </div>

            <div className="signin-divider">
            <span className="line"></span>
            <span className="or-text">Create Account and Start Your Journey</span>
            <span className="line"></span>
          </div>
            
            <div className="signin-submit">
              <Button text="Create Account" onClick={handleSignup} />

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
