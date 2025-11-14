import React from "react";
import "./CallToAction.css";
import { Link } from "react-router-dom";

const CallToAction = () => {
  return (
    <div className="cta">
      <div className="cta-heading">
        <h1>Ready to get started?</h1>
        <p>Join PathFinder today and embark on your journey to success!</p>
      </div>
      <div className="cta-button">
        <Link to="/form">
          <button>Get Started</button>
        </Link>
      </div>
    </div>
  );
};

export default CallToAction;
