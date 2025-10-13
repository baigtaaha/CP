import React from "react";
import "./Navbar.css";
import { Link } from "react-router-dom";

const Navbar = () => {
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
          <li>FEATURES</li>
          <li>ABOUT</li>
          <li>CONTACT</li>
        </ul>
      </div>
      <div className="navbar-user">
        <Link to="/login">
          <button>Login</button>
        </Link>
        <Link to="/register">
          <button>Register</button>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
