import React from "react";
import "./CSS/FormPage.css";
import { useState, useRef } from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import { toast } from "react-toastify";
import pdf_icon from "../Components/Assests/pdf.png";
import step1Image from "../Components/Assests/step1.png";
import step2Image from "../Components/Assests/step2.png";
import step3Image from "../Components/Assests/step3.png";

const FormPage = () => {
  // state for step 1,2,3
  const [currentStep, setcurrentStep] = useState(1);
  const [currentStepName, setcurrentStepName] = useState("Context & Goal");

  // drag and drop states and handlers
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(e.type === "dragenter" || e.type === "dragover");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    const files = e.dataTransfer.files;
    if (files && files[0]) {
      console.log("Dropped file:", files[0]);
    }
  };

  const [uploadStatus, setUploadStatus] = useState("idle"); // pending | success | error
  const [uploadedFile, setUploadedFile] = useState(null);
  const handleBrowse = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      toast.error("Only PDF files are allowed");
      setUploadStatus("error");
      return;
    }

    setUploadStatus("pending");
    setUploadedFile(file);

    // Simulate upload delay
    setTimeout(() => {
      setUploadStatus("success");
      toast.success("Resume uploaded successfully", {
        theme: "dark",
      });
    }, 1500);
  };

  // scroll to top of the page function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
    });
  };

  // handle step change from 1 to 2
  const handleStepChangeTo2 = () => {
    if (
      currentStatus === "" ||
      targetGroup === "" ||
      yearsOfExperience === ""
    ) {
      toast.error("Please fill all the mandatory fields before proceeding.", {
        autoClose: 2000,
        position: "top-center",
        theme: "dark",
      });
    } else {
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
  const [yearsOfExperience, setYearsOfExperience] = useState(0);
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

  // states of forms step 1
  const [currentStatus, setCurrentStatus] = useState("");
  const [targetGroup, setTargetGroup] = useState("");

  // states of forms step 2
  // (handled above in drag and drop section)

  // states of forms step 3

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
                      <option value="fullStackDeveloper">
                        Full Stack Developer
                      </option>
                      <option value="dataScientist">Data Scientist</option>
                      <option value="frontEndDeveloper">
                        Frontend Developer
                      </option>
                      <option value="backEndDeveloper">
                        Backend Developer
                      </option>
                      <option value="mobileAppDeveloper">
                        Mobile App Developer
                      </option>
                      <option value="gameDeveloper">Game Developer</option>
                      <option value="devOps">
                        DevOps / Site Reliability Engineering
                      </option>
                      <option value="cloudEngineer">Cloud Engineer</option>
                      <option value="ux/uiDesigner">UX/UI Designer</option>
                      <option value="productManager">Product Manager</option>
                      <option value="softwareTesting">Software Testing</option>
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
                    <img src={step2Image} alt="step1" />
                  </div>
                  <div className="form-step-details">
                    <h3>Provide your Experience</h3>
                    <p>
                      Choose how you'd like to provide your experience. You can
                      upload your resume or manually input your experience.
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
                    {uploadStatus === "success" && uploadedFile && (
                      <>
                        <p className="upload-status">
                          Uploaded: {uploadedFile.name}
                        </p>
                        <p>Size: {(uploadedFile.size / 1024).toFixed(2)} KB</p>
                      </>
                    )}
                  </div>
                  <div className="divider">
                    <span className="line"></span>
                    <span className="text">or</span>
                    <span className="line"></span>
                  </div>
                  <h3>Manually Enter Experience</h3>
                  <div className="form-step2-experience-textarea">
                    <div className="form-step2-experience-textarea-container">
                      <div>
                        <label>Tell your Skills</label>
                        <textarea
                          name=""
                          id=""
                          cols="30"
                          rows="10"
                          placeholder="Example: Python, React, MongoDB, AWS, SQL, Team Leadership, Communication, Problem-Solving..."
                        ></textarea>
                      </div>
                      <div>
                        <label>Tell your Work/Project History</label>
                        <textarea
                          name=""
                          id=""
                          cols="50"
                          rows="10"
                          placeholder="Start with your most recent role. Describe your main responsibilities and what you achieved (e.g., 'Implemented X which resulted in Y'). Include any significant personal projects."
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
                      Please review your information below and submit to receive
                      your personalized career roadmap.
                    </p>
                  </div>
                </div>
                <div className="form-step3-review">
                  <h5>Summary of your Information</h5>
                  <div className="form-step3-review-details">
                    <p>
                      <strong>Current Status:</strong> Student
                    </p>
                    <p>
                      <strong>Target Path:</strong> Full Stack Developer
                    </p>
                    <p>
                      <strong>Years of Experience:</strong> 2 years
                    </p>
                    <p>
                      <strong>Technical Skills:</strong> Python, React, Node.js
                    </p>
                    <p>
                      <strong>Soft Skills:</strong> Teamwork, Communication,
                    </p>
                    <p>
                      <strong>Work/Project History:</strong> Intern at XYZ Corp,
                      Developed a personal project on...
                    </p>
                  </div>
                  {/* navigate to Reco Page */}
                  <div className="form-submission-btn">
                    <button onClick={handleStepBackTo2} className="back-btn">
                      Back
                    </button>
                    <button className="continue-btn">Submit</button>
                  </div>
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
