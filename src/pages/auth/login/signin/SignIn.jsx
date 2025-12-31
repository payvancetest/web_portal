import React, { useState } from "react";
import InputField from "../../../../components/common/input/InputField.jsx";
import Button from "../../../../components/common/button/Button.jsx";
import "./SignIn.css";

const SignIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    console.log(email, password);
  };

  return (
    <div className="signin-wrapper">
      <div className="signin-card">
        <div className="signin-left">
          <h2>Log In</h2>

          <InputField
            label="Email"
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputField
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="signin-options">
            <label>
              <input type="checkbox" /> Remember me
            </label>
            <span className="forgot">Forgot password?</span>
          </div>

          <Button text="LOG IN" onClick={handleLogin} />
        </div>

        <div className="signin-right">
          <h2>Hello, Friend!</h2>
          <p>Enter your personal details and start journey with us</p>
          <Button text="REGISTER" variant="outline" />
        </div>
      </div>
    </div>
  );
};

export default SignIn;
