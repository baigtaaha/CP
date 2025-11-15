import React, { useContext, useState } from "react";
import "./CSS/Login.css";
import { AppContext } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setToken, backendURL } = useContext(AppContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(backendURL + "/api/v1/users/login", {
        username,
        password,
      });
      if (response.data.success) {
        const newToken = response.data.data.accessToken;
        setToken(newToken);
        localStorage.setItem("token", newToken);
        toast.success("Logged In Successfully");
        navigate("/");
      } else {
        toast.error(response.data.errors);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  return (
    <div className="login">
      <h1>Welcome Back</h1>
      <div className="login-form-container">
        <form className="login-form" onSubmit={handleLogin}>
          <h5>Username</h5>
          <input
            type="username"
            placeholder="Enter your username"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <h5>Password</h5>
          <input
            type="password"
            placeholder="Enter your Password"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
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
