import React, { useContext, useState, useEffect, useNavigate} from "react";
import "./CSS/Register.css";
import { AppContext } from "../Context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";

const Register = () => {
  const [fullName, setFullName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const skills = null
  const { token, setToken, backendURL } = useContext(AppContext);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      console.log("Backend URL:", backendURL);
      const response = await axios.post(backendURL + "/api/v1/users/register", {
        fullName,
        username,
        email,
        password,
        skills
      });
      console.log(response.data);
      if (response.data.success) {
        setToken(response.data.token);
        localStorage.setItem("token", response.data.token);
        toast.success("Account Created Successfully");
        // Redirect to home Page
        navigate("/");
      } else {
        toast.error(response.data.errors);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (token) {
      // Redirect to home Page
      window.location.href = "/";
    }
  }, [token]);
  return (
    <div className="register">
      <h1>Create your Account</h1>
      <div className="register-form-container">
        <form className="register-form" onSubmit={handleRegister}>
          <h5>User Name</h5>
          <input
            type="text"
            placeholder="Enter your User Name"
            name="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <h5>Name</h5>
          <input
            type="text"
            placeholder="Enter your Name"
            name="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
          <h5>Email</h5>
          <input
            type="email"
            placeholder="Enter your Email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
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
