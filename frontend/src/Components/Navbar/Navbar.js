import React, { useContext, useState } from "react";
import "./Navbar.css";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { AppContext } from "../../Context/AppContext";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);
  const { setToken } = useContext(AppContext);

  const navigate = useNavigate();
  const handleLogout = () => {
    setToken("");
    navigate("/");
    toast.success("Logout successfully", {
      theme: "dark",
    });
  };
  return (
    <div className="navbar">
      <div className="navbar-heading">
        <h2>
          <Link to="/">PathFinder</Link>
        </h2>
      </div>

      {/* Dropdown toggle for mobile */}
      <div className="navbar-dropdown-toggle">
        <button
          className={`dropdown-toggle ${showMenu ? "rotated" : ""}`}
          onClick={() => setShowMenu(!showMenu)}
        >
          ▼
        </button>
      </div>

      {/* Full nav links for desktop */}
      <div className="navbar-links full-nav">
        <ul>
          <li>
            <Link to="/">HOME</Link>
          </li>
          <li>
            <Link to="/features">FEATURES</Link>
          </li>
          <li>
            <Link to="/about">ABOUT</Link>
          </li>
          <li>
            <Link to="/contact">CONTACT</Link>
          </li>
        </ul>
      </div>

      {/* Collapsible mobile menu */}
      {showMenu && (
        <div className="navbar-links mobile-nav">
          <ul>
            <li>
              <Link to="/">HOME</Link>
            </li>
            <li>
              <Link to="/features">FEATURES</Link>
            </li>
            <li>
              <Link to="/about">ABOUT</Link>
            </li>
            <li>
              <Link to="/contact">CONTACT</Link>
            </li>
          </ul>
        </div>
      )}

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
        <>
          <div className="navbar-user">
            <div className="navbar-progress">
              <Link to="/recommendation">
                <button>Progress</button>
              </Link>
            </div>
            <div className="navbar-logout">
              <button onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Navbar;
