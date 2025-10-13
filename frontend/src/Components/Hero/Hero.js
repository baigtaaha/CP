import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-heading">
        <h1>
          Unlock Your <span>Career Potential</span>
        </h1>
      </div>
      <div className="hero-details">
        <p>
          PathFinder analyzes your skills, resume, and projects to provide
          personalized
          <br />
          career guidance, course recommendations, and project ideas to help you
          <br />
          reach your goals.
        </p>
      </div>
      <div className="hero-button">
        <Link to="/form">
          <button>Find your Path</button>
        </Link>
      </div>
    </div>
  );
};

export default Hero;
