import React from "react";
import "./CSS/About.css";
import { useState } from "react";
import member from "../Components/Assests/user_about.png";
import FAQItem from "../Components/FAQItem/FAQItem";

// fAQS questions and answers
const faqData = [
  {
    question: "What is PathFinder?",
    answer:
      "PathFinder is a career recommendation app designed to help individuals discover their ideal career paths...",
  },
  {
    question: "How does PathFinder work?",
    answer:
      "It uses personalized assessments and algorithms to match your skills and goals with suitable careers.",
  },
  {
    question: "Is PathFinder free to use?",
    answer: "Yes, PathFinder is completely free for all users.",
  },
];

const About = () => {
  const [openIndex, setOpenIndex] = useState(null); // for faqs index
  return (
    <div className="about">
      <h1>About PathFinder</h1>
      <h3>Our Mission</h3>
      <p>
        Our mission is to democratize career development by replacing generic
        advice with highly personalized, actionable roadmaps. We aim to empower
        every user from students to career changers to clearly define their
        professional goals and receive the precise, step-by-step guidance
        necessary to achieve them, making their dream career an undeniable
        reality.
      </p>
      <h3>Our Vision</h3>
      <p>
        To be the world's leading intelligent career companion. We envision a
        future where every professional journey is guided by data, driven by
        personal context, and constantly evolving to meet the demands of the
        modern job market. Our platform will seamlessly track progress, identify
        skill gaps in real-time, and continuously adapt the roadmap, ensuring
        our users always stay on the fastest, most effective path to success.
      </p>
      <h3>Meet the Team</h3>
      <p>
        Our team is composed of passionate individuals with backgrounds and
        expertise in technology, and education. We are united by our shared
        commitment to helping people succeed in their careers. Here are some of
        our key team members:
      </p>
      <div className="about-team-container">
        <div className="about-team-details">
          <img src={member} alt="teamMember" />
          <p className="member-name">Team Member 1</p>
          <p className="member-description">Developer</p>
        </div>
        <div className="about-team-details">
          <img src={member} alt="teamMember" />
          <p className="member-name">Team Member 2</p>
          <p className="member-description">Developer</p>
        </div>
        <div className="about-team-details">
          <img src={member} alt="teamMember" />
          <p className="member-name">Team Member 3</p>
          <p className="member-description">Developer</p>
        </div>
      </div>
      <div className="about-faqs">
        <h3>Frequently Asked Questions</h3>
        <div className="faq-list">
          {faqData.map((item, index) => (
            <FAQItem
              key={index}
              index={index}
              question={item.question}
              answer={item.answer}
              isOpen={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
