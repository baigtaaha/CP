import React from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };
  return (
    <div className="navbar">
      <div className="navbar-heading">
        <h2>
          <Link to="/">PathFinder</Link>
        </h2>
      </div>
      <div className="navbar-links">
        <ul>
          <Link to="/">
            <li>HOME</li>
          </Link>
          <Link to="/features">
            <li>FEATURES</li>
          </Link>
          <Link to="/about">
            <li>ABOUT</li>
          </Link>
          <Link to="/contact">
            <li>CONTACT</li>
          </Link>
        </ul>
      </div>
      {!localStorage.getItem("token") ? (
        <div className="navbar-user">
          <Link to="/login">
            <button>Login</button>
          </Link>
          <Link to="/register">
            <button>Register</button>
          </Link>
        </div>
      ) : (
        <div className="navbar-logout">
          <button onClick={handleLogout}>Logout</button>
        </div>
      )}
    </div>
  );
};

export default Navbar;
