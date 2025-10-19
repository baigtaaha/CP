import React from "react";
import "./CSS/Features.css";
import { Link } from "react-router-dom";
import tailored_learning from "../Components/Assests/tailored_learning.png"
import community from "../Components/Assests/community.png"
import continuous_updates from "../Components/Assests/continuous_updates.png"
import flexible_adjustments from "../Components/Assests/flexible_adjustments.png"
import milestones from "../Components/Assests/milestone.png"
import real_world from "../Components/Assests/real_world.png"
import roadmap from "../Components/Assests/roadmap.png"
import skill_based from "../Components/Assests/skill_based.png"
import skill_enhancement from "../Components/Assests/skill_enhancement.png"
 

const Features = () => {
  return (
    <div className="features">
      <div className="features-main-heading">
        <h3>PathFinder Features</h3>
        <p>
          Explore the powerful features that makes PathFinder the ultimate tool
          for career development.
        </p>
      </div>
      <div className="features-lists">
        {/* Course */}
        <div className="features-lists-details">
          <h1>Personalized Course Recommendations</h1>
          <p>
            PathFinder analyzes your skills, interests, and career goals to
            recommend the most relevant courses. Our intelligent algorithm
            ensures you're always learning what matters most for your desired
            path.
          </p>
        </div>
        <div className="features-lists-columns">
          <div className="features-lists-columns-container">
            <img src={tailored_learning} alt="tailoredLearningPaths" />
            <p className="heading">Tailored Learning Paths</p>
            <p className="description">
              Receive course suggestions specifically designed for your unique
              career aspirations.
            </p>
          </div>
          <div className="features-lists-columns-container">
            <img src={skill_based} alt="skill_based" />
            <p className="heading">Skill-Based Matching</p>
            <p className="description">
              Find courses that align with your current skill set and help you
              bridge any gaps.
            </p>
          </div>
          <div className="features-lists-columns-container">
            <img src={continuous_updates} alt="continuous_updates" />
            <p className="heading">Continuous Updates</p>
            <p className="description">
              Stay ahead with recommendations that adapt to the latest industry
              trends and job market demands.
            </p>
          </div>
        </div>

        {/* Roadmaps */}
        <div className="features-lists-details">
          <h1>Roadmap Generation</h1>
          <p>
            PathFinder creates detailed roadmaps to guide you through your
            career journey. Each roadmap outlines the steps, courses, and
            projects needed to achieve your goals, providing a clear path to
            success.
          </p>
        </div>
        <div className="features-lists-columns">
          <div className="features-lists-columns-container">
            <img src={roadmap} alt="roadmap" />
            <p className="heading">Step-by-Step Guidance</p>
            <p className="description">
              Follow a structured plan with clear milestones and actionable
              steps.
            </p>
          </div>
          <div className="features-lists-columns-container">
            <img src={milestones} alt="milestones" />
            <p className="heading">Milestone Tracking</p>
            <p className="description">
              Monitor your progress and celebrate achievements along the way.
            </p>
          </div>
          <div className="features-lists-columns-container">
            <img src={flexible_adjustments} alt="flexible_adjustments" />
            <p className="heading">Flexible Adjustments</p>
            <p className="description">
              Adapt your roadmap as your goals evolve or new opportunities
              arise.
            </p>
          </div>
        </div>

        {/* Project */}
        <div className="features-lists-details">
          <h1>Project Details</h1>
          <p>
            PathFinder provides in-depth details on projects that can enhance
            your portfolio and skills. Access project descriptions, required
            skills, and resources to help you create impactful work.
          </p>
        </div>
        <div className="features-lists-columns">
          <div className="features-lists-columns-container">
            <img src={real_world} alt="real_world" />
            <p className="heading">Real-World Applications</p>
            <p className="description">
              Engage in projects that simulate real-world scenarios and
              challenges.
            </p>
          </div>
          <div className="features-lists-columns-container">
            <img src={skill_enhancement} alt="skill_enhancement" />
            <p className="heading">Skill Enhancement</p>
            <p className="description">
              Develop and refine the skills most sought after by employers in
              your target field.
            </p>
          </div>
          <div className="features-lists-columns-container">
            <img src={community} alt="community" />
            <p className="heading">Community Support</p>
            <p className="description">
              Connect with other learners and mentors for guidance and
              collaboration.
            </p>
          </div>
        </div>
      </div>

      <div className="features-cta">
        <h2>Ready to Transform Your Career?</h2>
        <p>
          Join PathFinder today and unlock the tools you need to achieve your
          professional aspirations.
        </p>
        <Link to="/form">
          <button className="features-cta-button">Get Started</button>{" "}
        </Link>
      </div>
    </div>
  );
};

export default Features;
