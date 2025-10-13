import React from "react";
import "./CSS/Register.css";

const Register = () => {
  return (
    <div className="register">
      <h1>Create your Account</h1>
      <div className="register-form-container">
        <form className="register-form">
          <h5>User Name</h5>
          <input type="text" placeholder="Enter your User Name" required/>
          <h5>Name</h5>
          <input type="text" placeholder="Enter your Name" required />
          <h5>Email</h5>
          <input type="email" placeholder="Enter your Email" required />
          <h5>Password</h5>
          <input type="password" placeholder="Enter your Password" required />
          <button type="submit">Register</button>
        </form>
        <p>
          Already have an account? <a href="/login">Login</a>
        </p>
      </div>
    </div>
  );
};

export default Register;
