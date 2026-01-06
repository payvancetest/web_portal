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
import { OptionInputBox } from "../../../../components/common/optioninputbox/OptionInputBox.jsx";
// Theme context for setting theme while signing in
import { useTheme } from "../../../../context/ThemeContext.jsx";
// React Router components for routing
import { useNavigate } from 'react-router-dom';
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
  const [roles, setRoles] = useState([]);
  const [type, setType] = useState(""); 
  const [fullName, setFullName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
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
    } catch {
      toast.error("Failed to fetch roles");
    }
  };
  fetchRoles();
}, []);

  const handleLogin = async () => {
  if (!email || !password) return;
  try {
    const response = await authServices.login(email, password); // <-- call service
    navigate(response.data.redirectUrl || "/dashboard");
  } catch (error) {
  toast.error(error.response.data || "Login failed. Please try again.");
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
    toast.error("Please fill all required fields");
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
    toast.success(response.data || "Registered successfully. Verify email.");
    setShowRegister(false);
    setFullName("");
    setEmail("");
    setPassword("");
    setMobileNumber("");
    setOrganizationName("");
    setType("");

  } catch (error) {
    toast.error(
     error.response.data ||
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

  // handle back to sign in button click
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
              

              <OptionInputBox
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
              </OptionInputBox>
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
