import React, { useState, useContext, useEffect } from "react";
import { AppContext } from "../Context/AppContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { HashLoader } from "react-spinners/HashLoader";
import "./CSS/Recommendation.css";

const Recommendation = () => {
  const navigate = useNavigate();
  const { backendURL } = useContext(AppContext);

  // use states for recommendations, projects and courses
  const [steps, setSteps] = useState([]);
  const [projects, setProjects] = useState([]);
  const [courses, setCourses] = useState([]);

  // for loader spinner
  const [loading, setLoading] = useState(false);

  // for fetching recommendations from backend
  const fetchRecommendations = async () => {
    const token = localStorage.getItem("token");
    // checking for login
    if (!token) {
      toast.error("Session expired. Please login again!");
      navigate("/login");
      return;
    }
    try {
      const response = await axios.get(
        backendURL + "/api/v1/data/user-recommendation",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          withCredentials: true,
        }
      );

      if (response.data.status === "success") {
        const roadmap = response.data.data.roadmap;

        const firstIncomplete = roadmap.findIndex((step) => !step.completed);

        setSteps(
          roadmap.map((step, index) => ({
            ...step,
            status: step.completed
              ? "completed"
              : index === firstIncomplete
              ? "current"
              : "pending",
          }))
        );

        setProjects(
          response.data.data.projects.map((p) => ({
            ...p,
            status: p.completed ? "completed" : "pending",
          }))
        );

        setCourses(response.data.data.courses);
      }
    } catch (error) {
      console.error("Error fetching recommendations: ", error);
      toast.error("Failed to fetch recommendations. Please try again.");
      navigate("/form");
    } finally {
      setLoading(false);
    }
  };

  // for updating the recommendations and projects status on load
  const updateStepStatus = async (index, completed) => {
    const token = localStorage.getItem("token");
    return axios.patch(
      backendURL + "/api/v1/data/update-step-status",
      { index, completed },
      {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      }
    );
  };
  const updateProjectStatus = async (index, completed) => {
    const token = localStorage.getItem("token");
    return axios.patch(
      backendURL + "/api/v1/data/update-project-status",
      { index, completed },
      {
        headers: { Authorization: `Bearer ${token}` },
        withCredentials: true,
      }
    );
  };

  useEffect(() => {
    fetchRecommendations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Calculate overall progress
  const totalItems = steps.length + projects.length;
  const completedItems =
    steps.filter((s) => s.completed).length +
    projects.filter((p) => p.completed).length;
  const progress = totalItems
    ? Math.round((completedItems / totalItems) * 100)
    : 0;

  const handleComplete = async () => {
    const nextIndex = steps.findIndex((s) => s.status === "current");
    if (nextIndex === -1) return;

    // const updatedSteps = steps.map((step, i) => {
    //   if (i === nextIndex) return { ...step, status: "completed" };
    //   if (i === nextIndex + 1) return { ...step, status: "current" };
    //   return step;
    // });

    // setSteps(updatedSteps);
    try {
      await updateStepStatus(nextIndex);
      toast.success("Step marked as complete!");
      fetchRecommendations();
    } catch (error) {
      toast.error("Error saving to Server");
      console.error("Error updating step status: ", error);
    }
  };

  const handleCompleteProject = async (index) => {
    // const updatedProjects = projects.map((project, i) =>
    //   i === index ? { ...project, status: "completed" } : project
    // );
    // setProjects(updatedProjects);

    try {
      await updateProjectStatus(index);
      toast.success("Project marked as complete!");
      fetchRecommendations();
    } catch (error) {
      toast.error("Error saving to Server");
      console.error("Error updating step status: ", error);
    }
  };

  return (
    <>
      {loading && (
        <div className="fullscreen-loader">
          <HashLoader size={100} />
          <p
            style={{
              marginTop: "15px",
              fontSize: "18px",
              color: "black",
            }}
          >
            Displaying your Recommendations… Please wait
          </p>
        </div>
      )}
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
                    <div className={`circle ${step.status}`}></div>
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
                <div key={index} className={`card ${project.status}`}>
                  <h4>{project.title}</h4>
                  <p>{project.tech}</p>
                  {project.completed ? (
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
              {courses.map((course, i) => (
                <div key={i} className="card">
                  <h4>{course.title}</h4>
                  {course.link && (
                    <a
                      href={course.link}
                      target="_blank"
                      rel="noreferrer"
                      className="course-link"
                    >
                      Go to Course →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Recommendation;
