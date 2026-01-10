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
import OptionInputBox from "../../../../components/common/optioninputbox/OptionInputBox.jsx";
import { useTheme } from "../../../../context/ThemeContext.jsx";
import { useNavigate } from 'react-router-dom';
import { formConfig } from "../../../../config/formConfig.js";
// import login action from authSlice
import { login } from "../../../../redux/slices/authSlice";

import "./SignIn.css";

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
  const [roles, setRoles] = useState([]);
  const [type, setType] = useState("");
  const [fullName, setFullName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [remember, setRemember] = useState(false);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const navigate = useNavigate();

  /* Fetch roles on component mount 
     called only once when component mounts
  */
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

  /* Handle login button click for the sign in form */
  // login action and navigate based on role
  const handleLogin = async () => {
    if (!email || !password) return;
    try {
      const result = await dispatch(
        login({ username: email, password })
      ).unwrap();

      const roleId = result.roleId;
      if (roleId === 4 || roleId === 5) {
        navigate("/profile");
      } else {
        navigate("/dashboard");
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
            <InputField
              label={formConfig.signin.mobileno.label}
              type="tel"
              value={mobileNumber}
              onChange={(e) => setMobileNumber(e.target.value)}
              name="mobileNumber"
              validationType="MOBILE"
            />
            <InputField
              label={formConfig.signin.organization.label}
              type="tel"
              value={organizationName}
              onChange={(e) => setOrganizationName(e.target.value)}
              max={50}
              validationType="ALPHANUMERIC"
            />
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

            <OptionInputBox
              label={formConfig.signin.role.label}
              name="role"
              value={type}
              classN="large"
              options={roles}
              onChange={(e) => setType(e.target.value)}
            />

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
