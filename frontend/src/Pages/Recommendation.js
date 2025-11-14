import React, { useState } from "react";
import "./CSS/Recommendation.css";

const Recommendation = () => {

  // temporary data later on will be fetched from backend
  const [steps, setSteps] = useState([
    {
      title: "Master JavaScript Fundamentals",
      description: "Deep dive into ES6, DOM, and asynchronous JS.",
      status: "completed",
    },
    {
      title: "Build a CRUD API with Node.js",
      description: "Learn backend structure and RESTful API creation.",
      status: "current",
    },
    {
      title: "Learn React Hooks",
      description: "Understand useState, useEffect, and custom hooks.",
      status: "pending",
    },
    {
      title: "Master MongoDB",
      description: "Work with NoSQL databases and data modeling.",
      status: "pending",
    },
    {
      title: "Create a Full Stack Project",
      description: "Integrate frontend and backend with MERN.",
      status: "pending",
    },
    {
      title: "Add Authentication",
      description: "Secure your app with JWT and sessions.",
      status: "pending",
    },
    {
      title: "Deploy Your Application",
      description: "Learn deployment with Vercel and Render.",
      status: "pending",
    },
    {
      title: "Explore Advanced React Patterns",
      description: "Work with Context, Reducers, and Performance.",
      status: "pending",
    },
  ]);

  const [projects, setProjects] = useState([
    {
      title: "Portfolio Website",
      tech: "React | Tailwind | Vite",
      status: "completed",
    },
    {
      title: "Task Manager App",
      tech: "Node.js | Express | MongoDB",
      status: "pending",
    },
    {
      title: "E-commerce Dashboard",
      tech: "React | Redux | Firebase",
      status: "pending",
    },
  ]);

  // Calculate overall progress
  const totalItems = steps.length + projects.length;
  const completedItems =
    steps.filter((s) => s.status === "completed").length +
    projects.filter((p) => p.status === "completed").length;
  const progress = Math.round((completedItems / totalItems) * 100);

  const handleComplete = () => {
    const nextIndex = steps.findIndex((s) => s.status === "current");
    if (nextIndex === -1) return;

    const updatedSteps = steps.map((step, i) => {
      if (i === nextIndex) return { ...step, status: "completed" };
      if (i === nextIndex + 1) return { ...step, status: "current" };
      return step;
    });

    setSteps(updatedSteps);
  };

  const handleCompleteProject = (index) => {
    const updatedProjects = projects.map((project, i) =>
      i === index ? { ...project, status: "completed" } : project
    );
    setProjects(updatedProjects);
  };

  return (
    <div className="recommendation">
      <h1>Recommendations</h1>
      {/* Progress Bar Section */}
      <div className="recommendation-progress-tracker">
        <p>Target Group</p>
        <div className="progress-info">
          <h3>{progress}% Completed</h3>
          <p>
            {completedItems}/{totalItems} tasks done
          </p>
        </div>
        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
      <div className="dashboard-container">
        {/* Left Side - Roadmap */}
        <div className="roadmap-section">
          <h2>Learning Roadmap</h2>
          <div className="roadmap-container">
            <div className="steps-container">
              {steps.map((step, index) => (
                <div key={index} className="step">
                  <div
                    className={`circle ${
                      step.status === "completed"
                        ? "completed"
                        : step.status === "current"
                        ? "current"
                        : "pending"
                    }`}
                  ></div>
                  <div className="step-details">
                    <h4>{step.title}</h4>
                    <p>{step.description}</p>
                  </div>
                </div>
              ))}
              <button className="mark-complete-btn" onClick={handleComplete}>
                Mark as Complete
              </button>
            </div>
          </div>
        </div>

        {/* Right Side - Projects & Courses */}
        <div className="side-section">
          <div className="projects">
            <h3>Projects</h3>
            {projects.map((project, index) => (
              <div
                key={index}
                className={`card ${
                  project.status === "completed" ? "completed" : "pending"
                }`}
              >
                <h4>{project.title}</h4>
                <p>{project.tech}</p>
                {project.status === "completed" ? (
                  <span className="status-label">Completed</span>
                ) : (
                  <button
                    className="btn-small"
                    onClick={() => handleCompleteProject(index)}
                  >
                    Mark as Complete
                  </button>
                )}
              </div>
            ))}
          </div>

          <div className="courses">
            <h3>Courses</h3>
            <div className="card">
              <h4>React for Beginners [FREE]</h4>
              <a href="https://www.coursera.com" className="course-link">
                Go to Course
              </a>
            </div>
            <div className="card">
              <h4>Advanced Node.js [PAID]</h4>
              <a href="https://www.coursera.com" className="course-link">
                Go to Course
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Recommendation;
