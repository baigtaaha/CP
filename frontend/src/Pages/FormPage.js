import "./CSS/FormPage.css";
import { useState, useRef, useContext } from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import { toast } from "react-toastify";
import { CircleLoader, HashLoader } from "react-spinners";
import { AppContext } from "../Context/AppContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import pdf_icon from "../Components/Assests/pdf.png";
import step1Image from "../Components/Assests/step1.png";
import step2Image from "../Components/Assests/step2.png";
import step3Image from "../Components/Assests/step3.png";

const FormPage = () => {
  const { backendURL, token } = useContext(AppContext);
  const navigate = useNavigate();

  // state management
  const [currentStep, setcurrentStep] = useState(1);
  const [currentStepName, setcurrentStepName] = useState("Context & Goal");

  // states for step 1
  const [currentStatus, setCurrentStatus] = useState("");
  const [targetGroup, setTargetGroup] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState(0);

  // states of step 2
  const [skills, setSkills] = useState("");
  const [workExperience, setWorkExperience] = useState("");
  const [projects, setProjects] = useState("");
  const [loading, setLoading] = useState(false); // for loader spinner in spinner
  const [loadingRecommendation, setLoadingRecommendation] = useState(false); // spinner for recommendation generation

  // drag and drop states and handlers
  const [dragActive, setDragActive] = useState(false);
  const [uploadStatus, setUploadStatus] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);

  //login or register checking states
  const [showLoginModal, setShowLoginModal] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    setDragActive(false);
    if (file) {
      setUploadedFile(file);
      handleResumeParsing(file);
    }
  };

  const handleBrowse = (e) => {
    const file = e.target.files[0];
    if (file) {
      setUploadedFile(file);
      handleResumeParsing(file);
    }
  };

  // scroll to top of the page function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // handle step change from 1 to 2
  const handleStepChangeTo2 = () => {
    if (
      currentStatus === "" ||
      targetGroup === "" ||
      yearsOfExperience === ""
    ) {
      toast.error("Please fill all the fields before proceeding.", {
        autoClose: 2000,
        theme: "dark",
      });
    } else {
      if (!token) {
        setShowLoginModal(true); // opens alertbox if not loggedin
        return;
      }
      setcurrentStep(2);
      setcurrentStepName("Provide your Experience");
      scrollToTop();
    }
  };
  const handleStepBackTo1 = () => {
    setcurrentStep(1);
    setcurrentStepName("Context & Goal");
    scrollToTop();
  };

  // handle step change from 2 to 3
  const handleStepChangeTo3 = () => {
    // checking for empty fields
    if (!skills || skills.trim().length < 5) {
      toast.error("Skills field is mandatory and must contain some text.", {
        autoClose: 3000,
        theme: "dark",
      });
      return;
    }
    setcurrentStep(3);
    setcurrentStepName("Review & Submit");
    scrollToTop();
  };
  const handleStepBackTo2 = () => {
    setcurrentStep(2);
    setcurrentStepName("Provide your Experience");
    scrollToTop();
  };

  // experience slider component
  // State to manage the slider's current value (defaulting to 0)
  const minRange = 0;
  const maxRange = 15;
  // Calculate the percentage fill for the slider track style
  const percentage =
    ((yearsOfExperience - minRange) / (maxRange - minRange)) * 100;
  // Handler to update the state when the slider is moved
  const handleSliderChange = (event) => {
    setYearsOfExperience(event.target.value);
  };
  const nodeRef = useRef(null);

  // resume parsing API call
  const handleResumeParsing = async (file) => {
    try {
      setLoading(true);
      setUploadStatus("pending");

      const formData = new FormData();
      formData.append("resume", file);

      const token = localStorage.getItem("token");

      const response = await axios.post(
        backendURL + "/api/v1/data/resume",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setLoading(false);
      setUploadStatus("success");

      const resumeData = response.data.data;

      // Resume NOT parsed properly
      if (
        !resumeData ||
        (!resumeData.skills &&
          !resumeData.projects &&
          !resumeData.work_experience)
      ) {
        toast.error("Could not parse resume. Please fill details manually.");
        return;
      }

      // Auto-fill fields
      setSkills(resumeData.skills ? resumeData.skills.join(", ") : "");
      setProjects(
        resumeData.projects
          ? Array.isArray(resumeData.projects)
            ? resumeData.projects
                .map((proj) => {
                  if (typeof proj === "string") return proj;

                  return `${proj.title}\nTech: ${proj.technologies}\nDetails: ${proj.description}\n`;
                })
                .join("\n")
            : resumeData.projects
          : ""
      );

      setWorkExperience(
        resumeData.work_experience
          ? Array.isArray(resumeData.work_experience)
            ? resumeData.work_experience
                .map((exp) => {
                  // If AI returned plain strings
                  if (typeof exp === "string") return exp;

                  return `${exp.role || "Role Not Specified"}\nCompany: ${
                    exp.company || "N/A"
                  }\nDuration: ${exp.duration || "N/A"}\nDetails: ${
                    exp.description || "N/A"
                  }\n`;
                })
                .join("\n")
            : resumeData.work_experience
          : ""
      );

      toast.success("Resume parsed successfully!");
      // Smooth scroll to form textarea section
      setTimeout(() => {
        document
          .getElementById("resume-textarea-section")
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 300);
    } catch (err) {
      setLoading(false);
      setUploadStatus("");
      console.error(err);
      toast.error("Resume parsing failed. Please try again.");
    }
  };

  // handle final submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    const payload = {
      currentStatus,
      targetGroup,
      yearsOfExperience,
      skills,
      projects,
      workExperience,
    };
    setLoadingRecommendation(true);
    try {
      const response = await axios.post(
        backendURL + "/api/v1/data/submit-details",
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );

      if (response.data.status) {
        toast.success("Recommendation Generated");
        navigate("/recommendation");
      } else {
        toast.error("Heavy traffic! Please try again later");
      }
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    } finally {
      setLoadingRecommendation(false);
    }
  };

  return (
    <div className="form-page">
      <TransitionGroup className="form-transition-group">
        <CSSTransition
          key={currentStep}
          timeout={300}
          classNames="fade"
          nodeRef={nodeRef}
        >
          <div className="form-container">
            {/* PROGRESS BAR */}
            <div className="form-progress-bar-container">
              <p>Step {currentStep} of 3</p>
              <div className="form-progress-bar-bg">
                <div
                  className="form-progress-bar-fill"
                  style={{ width: `${(currentStep / 3) * 100}%` }}
                ></div>
              </div>
              <p className="form-progress-name">{currentStepName}</p>
            </div>

            {/* STEP 1: CONTEXT & GOAL */}
            {currentStep === 1 && (
              <div>
                <div className="form-step-container">
                  <div className="form-step-image">
                    <img src={step1Image} alt="step1" />
                  </div>
                  <div className="form-step-details">
                    <h3>Context & Goals</h3>
                    <p>
                      Tell us about your current situation and what you're
                      hoping to achieve.
                    </p>
                    <p>This helps us tailor your career roadmap.</p>
                  </div>
                </div>
                <div className="form-step1-inputs">
                  <h5>Current Status</h5>
                  <div className="form-step1-inputs-details">
                    <div className="radio-group">
                      {["Employed", "Unemployed", "Student"].map((status) => (
                        <div
                          key={status}
                          className={`custom-radio-card ${
                            currentStatus === status ? "selected" : ""
                          }`}
                          onClick={() => setCurrentStatus(status)}
                        >
                          {/* Visually hidden radio input */}
                          <input
                            type="radio"
                            id={`status-${status.toLowerCase()}`}
                            name="currentStatusGroup"
                            value={status}
                            checked={currentStatus === status}
                            className="hidden-radio"
                            required
                          />

                          {/* Custom radio circle/indicator */}
                          <span className="radio-indicator"></span>

                          {/* The display text */}
                          <label htmlFor={`status-${status.toLowerCase()}`}>
                            {status}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="form-step-target">
                    <h5>Target Group</h5>
                    <select
                      name="target"
                      id="targetGroup"
                      value={targetGroup}
                      onChange={(e) => setTargetGroup(e.target.value)}
                      required
                    >
                      <option value="" disabled selected>
                        Select your target path
                      </option>
                      <option value="Full Stack Developer">
                        Full Stack Developer
                      </option>
                      <option value="Data Scientist">Data Scientist</option>
                      <option value="Frontend Developer">
                        Frontend Developer
                      </option>
                      <option value="Backend Developer">
                        Backend Developer
                      </option>
                      <option value="Mobile App Developer">
                        Mobile App Developer
                      </option>
                      <option value="Game Developer">Game Developer</option>
                      <option value="DevOps / Site Reliability Engineering">
                        DevOps / Site Reliability Engineering
                      </option>
                      <option value="Cloud Engineer">Cloud Engineer</option>
                      <option value="UX/UI Designer">UX/UI Designer</option>
                      <option value="Product Manager">Product Manager</option>
                      <option value="Software Testing">Software Testing</option>
                    </select>
                  </div>

                  <div className="form-step-experience">
                    <h5>Years of Experience</h5>
                    <div className="form-step-experience-slider">
                      <label htmlFor="experience-range">Years</label>
                      <input
                        type="range"
                        id="experience-range"
                        min={minRange}
                        max={maxRange}
                        step="1"
                        value={yearsOfExperience}
                        onChange={handleSliderChange}
                        style={{ "--track-fill-percent": `${percentage}%` }}
                        required
                      />
                      <p className="experience-value">{yearsOfExperience}</p>
                    </div>
                  </div>
                  <div className="form-submission-btn">
                    {showLoginModal && (
                      <div className="login-alert-overlay">
                        <div className="login-alert-box">
                          <h3>You are not logged in</h3>
                          <p>Please login or register to continue.</p>

                          <div className="login-alert-buttons">
                            <button
                              onClick={() => (window.location.href = "/login")}
                              className="login-btn"
                            >
                              Login
                            </button>

                            <button
                              onClick={() =>
                                (window.location.href = "/register")
                              }
                              className="register-btn"
                            >
                              Register
                            </button>
                          </div>

                          <button
                            className="close-alert"
                            onClick={() => setShowLoginModal(false)}
                          >
                            Close
                          </button>
                        </div>
                      </div>
                    )}

                    <button
                      onClick={handleStepChangeTo2}
                      className="continue-btn"
                    >
                      Continue
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Provide your experience */}
            {currentStep === 2 && (
              <div className="form-container">
                <div className="form-step-container">
                  <div className="form-step-image">
                    <img src={step2Image} alt="step2" />
                  </div>
                  <div className="form-step-details">
                    <h3>Provide your Experience</h3>
                    <p>
                      Choose how you'd like to provide your experience. <br />
                      You can upload your resume or can input your experience.
                    </p>
                  </div>
                </div>
                <div className="form-step2-inputs">
                  <h3>Upload your Resume</h3>
                  <div
                    className={`upload-container ${dragActive ? "active" : ""}`}
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={() => setDragActive(false)}
                    onDrop={handleDrop}
                  >
                    <>
                      <img
                        className="pdf-image"
                        src={pdf_icon}
                        alt="pdf icon"
                      />
                      <p>Drag and drop your resume</p>
                      <p>OR</p>
                      <label className="browse-btn">
                        Browse
                        <input
                          type="file"
                          onChange={handleBrowse}
                          hidden
                          accept=".pdf"
                        />
                      </label>
                    </>
                    {uploadStatus === "pending" && (
                      <p className="upload-status">Uploading...</p>
                    )}
                    {uploadStatus === "success" && uploadedFile && !loading && (
                      <>
                        <p className="upload-status">
                          Uploaded: <b>{uploadedFile.name}</b>
                        </p>
                        <p>
                          Size:{" "}
                          <b>{(uploadedFile.size / 1024).toFixed(2)} KB</b>
                        </p>
                      </>
                    )}
                    {loading && (
                      <div className="fullscreen-loader">
                        <CircleLoader size={100} />
                        <p
                          style={{
                            marginTop: "15px",
                            fontSize: "18px",
                            color: "black",
                          }}
                        >
                          Parsing your resume… Please wait
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="divider">
                    <span className="line"></span>
                    <span className="text">or</span>
                    <span className="line"></span>
                  </div>
                  <h3>Manually Enter/Review Experience</h3>
                  <div
                    id="resume-textarea-section"
                    className="form-step2-experience-textarea"
                  >
                    <div className="form-step2-experience-textarea-container">
                      {/* Skills & Technologies */}
                      <div>
                        <label>
                          Skills & Technologies{" "}
                          <span style={{ color: "red" }}>(Mandatory)</span>
                        </label>
                        <textarea
                          name="skills"
                          value={skills}
                          onChange={(e) => setSkills(e.target.value)}
                          cols="30"
                          rows="10"
                          placeholder="Enter your skills, separated by commas or new lines. Example:
Python,
React (Hooks, Redux),
Node.js (Express),
SQL,
Cloud (AWS/Azure),
Agile Methodology,
Problem Solving"
                          required
                        ></textarea>
                      </div>
                      {/* Project details */}
                      <div>
                        <label>
                          Project Details{" "}
                          <span style={{ color: "gray" }}>(Optional)</span>
                        </label>
                        <textarea
                          name="projects"
                          value={projects}
                          onChange={(e) => {
                            setProjects(e.target.value);
                          }}
                          cols="50"
                          rows="10"
                          placeholder="Include any significant personal or group projects, along with technologies used."
                        ></textarea>
                      </div>
                      {/* Work Experience details */}
                      <div>
                        <label>
                          Work Experience{" "}
                          <span style={{ color: "gray" }}>(Optional)</span>
                        </label>
                        <textarea
                          name="workExperience"
                          value={workExperience}
                          onChange={(e) => {
                            setWorkExperience(e.target.value);
                          }}
                          cols="50"
                          rows="10"
                          placeholder="Start with your most recent role. Describe your main responsibilities and achievements."
                        ></textarea>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-submission-btn">
                  <button onClick={handleStepBackTo1} className="back-btn">
                    Back
                  </button>
                  <button
                    onClick={handleStepChangeTo3}
                    className="continue-btn"
                  >
                    Continue
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Review & Submit */}
            {currentStep === 3 && (
              <div className="form-container">
                <div className="form-step-container">
                  <div className="form-step-image">
                    <img src={step3Image} alt="step1" />
                  </div>
                  <div className="form-step-details">
                    <h3>Review & Submit</h3>
                    <p>
                      Please confirm your information below. <br />
                      This final data will be sent to the AI to generate your
                      personalized career roadmap.
                    </p>
                  </div>
                </div>
                <div className="form-step3-review">
                  <h5>Summary of your Information</h5>
                  <div className="form-step3-review-details">
                    <p>
                      <strong>Current Status:</strong> {currentStatus}
                    </p>
                    <p>
                      <strong>Target Path:</strong>{" "}
                      {targetGroup
                        .replace(/([A-Z])/g, " $1")
                        .replace(/^./, (str) => str.toUpperCase())}
                    </p>
                    <p>
                      <strong>Years of Experience:</strong> {yearsOfExperience}{" "}
                      {yearsOfExperience === 1 ? "year" : "years"}
                    </p>
                    <hr style={{ margin: "10px 0" }} />
                    <p>
                      <strong>SKILLS:</strong>
                    </p>
                    <pre className="review-pre-block">{skills}</pre>

                    <p>
                      <strong>WORK EXPERIENCE:</strong>
                    </p>
                    <pre className="review-pre-block">
                      {workExperience || "N/A"}
                    </pre>

                    <p>
                      <strong>PROJECT DETAILS:</strong>
                    </p>
                    <pre className="review-pre-block">{projects || "N/A"}</pre>
                  </div>
                  {/* navigate to Reco Page */}
                  <div className="form-submission-btn">
                    <button onClick={handleStepBackTo2} className="back-btn">
                      Back
                    </button>
                    <button className="continue-btn" onClick={handleSubmit}>
                      Submit
                    </button>
                  </div>
                  {loadingRecommendation && (
                    <div className="fullscreen-loader">
                      <HashLoader size={100} />
                      <p
                        style={{
                          marginTop: "15px",
                          fontSize: "18px",
                          color: "black",
                        }}
                      >
                        Generating your Recommendations… Please wait
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </CSSTransition>
      </TransitionGroup>
    </div>
  );
};

export default FormPage;
