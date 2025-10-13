import React from 'react'
import './Main.css'
import courses from '../Assests/courses.png'
import project from '../Assests/project.png'
import roadmaps from '../Assests/roadmaps.png'

const main = () => {
  return (
    <div className="main">
      <div className="main-heading">
        <h1>How PathFinder Works For You</h1>
        <p>
          We provide a comprehensive toolkit to guide you on your professional
          journey.
        </p>
      </div>
      <div className="main-details">
        <div className="main-details-courses">
          <div className="main-details-image-container">
            <img src={courses} alt="courses-logo" />
          </div>
          <h5>Personalized Courses</h5>
          <p>
            Get recommendations for both free and paid courses tailored to fill
            your skill gaps and advance your career.
          </p>
        </div>
        <div className="main-details-roadmaps">
          <div className="main-details-image-container">
            <img src={roadmaps} alt="roadmap-logo" />
          </div>
          <h5>Custom Roadmaps</h5>
          <p>
            Receive step-by-step career roadmaps, showing you the exact path to
            take to achieve your dream job.
          </p>
        </div>
        <div className="main-details-projects">
          <div className="main-details-image-container">
            <img src={project} alt="project-logo" />
          </div>
          <h5>Project Ideas</h5>
          <p>
            Discover unique project ideas that align with your skills and career
            goals to build a standout portfolio.
          </p>
        </div>
      </div>
    </div>
  );
}

export default main
