import React from "react";
import "./CSS/Login.css";

const Login = () => {
  return (
    <div className="login">
      <h1>Welcome Back</h1>
      <div className="login-form-container">
        <form className="login-form">
          <h5>Email</h5>
          <input type="email" placeholder="Enter your Email" required />
          <h5>Password</h5>
          <input type="password" placeholder="Enter your Password" required />
          <p>Forgot your password?</p>
          <button type="submit">Login</button>
        </form>
      </div>
      <p>
        Don't have an account? <a href="/register">Sign Up</a>
      </p>
    </div>
  );
};

export default Login;
