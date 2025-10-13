import React from "react";
import "./CSS/FormPage.css";
import { useState } from "react";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import step1Image from "../Components/Assests/step1.png";

const FormPage = () => {
  // state for step 1,2,3
  const [currentStep, setcurrentStep] = useState(1);
  const [currentStepName, setcurrentStepName] = useState("Context & Goal");

  // state for radio button
  const [selectedValue, setSelectedValue] = useState("");
  
  // handle step change from 1 to 2
  const handleStepChangeTo2 = () => {
    setcurrentStep(2);
    setcurrentStepName("Provide your Experience");
  }

  // handle step change from 2 to 3
  const handleStepChangeTo3 = () => {
    setcurrentStep(3);
    setcurrentStepName("Review & Submit");
  }

  return (
    <div className="form-page">
      <TransitionGroup>
        <CSSTransition key={currentStep} timeout={300} classNames="fade">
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
                      hoping to achieve. This helps us tailor your career
                      roadmap.
                    </p>
                  </div>
                </div>
                <div className="form-step-inputs">
                  <h5>Current Status</h5>
                  <div className="form-step-inputs-details">
                    <form action="submit">
                      <input
                        type="radio"
                        id="option1"
                        value="option1"
                        checked={selectedValue === "option1"}
                      />
                      <label htmlFor="option1">Student</label>
                      <input
                        type="radio"
                        id="option1"
                        value="option1"
                        checked={selectedValue === "option1"}
                      />
                      <label htmlFor="option1">Employed</label>
                      <input
                        type="radio"
                        id="option1"
                        value="option1"
                        checked={selectedValue === "option1"}
                      />
                      <label htmlFor="option1">Unemployed</label>
                    </form>
                  </div>
                </div>

                <div className="form-step-target">
                  <h3>Target Group</h3>
                  <select name="target" id="">
                    <option value="default" disabled selected>
                      Select your target path
                    </option>
                    <option value="fullStackDeveloper">
                      Full Stack Developer
                    </option>
                    <option value="dataScientist">Data Scientiest</option>
                    <option value="frontEndDeveloper">
                      Frontend Developer
                    </option>
                    <option value="backEndDeveloper">Backend Developer</option>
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
                  <label>Years of Experience</label>
                  <input type="range" min="0" max="20" step="1" />
                </div>
                <button onClick={handleStepChangeTo2}>Continue</button>
              </div>
            )}

            {/* STEP 2: CONTEXT & GOAL */}
            {currentStep === 2 && (
              <div className="form-container">
                <div className="form-step-container">
                  <div className="form-step-image">{/* IMage left */}</div>
                  <div className="form-step-details">
                    <h3>Context & Goals</h3>
                    <p>
                      Tell us about your current situation and what you're
                      hoping to achieve. This helps us tailor your career
                      roadmap.
                    </p>
                  </div>
                </div>
                <div className="form-step-inputs">
                  <h5>Current Status</h5>
                  <form action="submit">
                    <input
                      type="radio"
                      id="option1"
                      value="option1"
                      checked={selectedValue === "option1"}
                    />
                    <label htmlFor="option1">Student</label>
                    <input
                      type="radio"
                      id="option1"
                      value="option1"
                      checked={selectedValue === "option1"}
                    />
                    <label htmlFor="option1">Employed</label>
                    <input
                      type="radio"
                      id="option1"
                      value="option1"
                      checked={selectedValue === "option1"}
                    />
                    <label htmlFor="option1">Unemployed</label>
                  </form>
                </div>

                <div className="form-step-target">
                  <h3>Target Group</h3>
                  <select name="target" id="">
                    <option value="default" disabled selected>
                      Select your target path
                    </option>
                    <option value="fullStackDeveloper">
                      Full Stack Developer
                    </option>
                    <option value="dataScientist">Data Scientiest</option>
                    <option value="frontEndDeveloper">
                      Frontend Developer
                    </option>
                    <option value="backEndDeveloper">Backend Developer</option>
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
                  <label>Years of Experience</label>
                  <input type="range" min="0" max="20" step="1" />
                </div>
                <button onClick={handleStepChangeTo2}>Continue</button>
              </div>
            )}
          </div>
        </CSSTransition>
      </TransitionGroup>
    </div>
  );
};

export default FormPage;
