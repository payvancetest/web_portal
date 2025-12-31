import React, { useState } from "react";

// Common reusable UI components
import InputField from "../../../../components/common/input/InputField.jsx";
import Button from "../../../../components/common/button/Button.jsx";
import Checkbox from "../../../../components/common/checkbox/Checkbox.jsx";
import Footer from "../../../../components/common/footer/Footer.jsx";

// Page-specific styles
import "./SignIn.css";

const SignIn = () => {
  // State to store user email input
  const [email, setEmail] = useState("");
  // State to store user password input
  const [password, setPassword] = useState("");
  // State to manage "Remember me" checkbox
  const [remember, setRemember] = useState(false);

  // handle click for login - will be implemented with API call later
  const handleLogin = () => {
  };

  // handle register button click - will be implemented later
  const handleRegister = () => {
  };
  

  return (
    <div className="signin-wrapper">

      {/* main container for sign in form */}
      <div className="signin-card">
        {/* left side - form fields */}
        <div className="signin-left">
          <h2>Sign In</h2>
        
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
            <Button text="LOG IN" onClick={handleLogin} />
          </div>

        {/* added line for other logins */}
          <div className="signin-divider">
            <span className="line"></span>
            <span className="or-text">Use Your Other Existing Account</span>
            <span className="line"></span>
          </div>

        {/* social login buttons */}
          <div className="signin-socials" aria-label="social sign in options">
            <button type="button" className="social-btn" aria-label="Facebook">f</button>
            <button type="button" className="social-btn" aria-label="Twitter">t</button>
            <button type="button" className="social-btn" aria-label="GitHub">{`{}`}</button>
            <button type="button" className="social-btn" aria-label="LinkedIn">in</button>
          </div>

        {/* footer */}
          <Footer>PayVance Innovations Private Limited © 2025</Footer>
        </div>
        
        {/* right side - welcome message */}
        <div className="signin-right">
          <div className="signin-right-icon" aria-hidden="true"></div>
          <h2>Welcome</h2>
          <p>Enter your personal details and start your journey</p>
        
        {/* Register button for the new user*/}
          <div className="signin-right-action">
            <Button text="Register" variant="outline" onClick={handleRegister} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
