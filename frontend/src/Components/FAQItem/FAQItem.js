import React from "react";
import "./FAQItem.css";

const FAQItem = ({ question, answer, isOpen, onToggle }) => {
  return (
    <div className="faq-item">
      <div className="faq-header" onClick={onToggle}>
        <p className="question">{question}</p>
        <span className={`arrow ${isOpen ? "open" : ""}`}>▼</span>
      </div>
      {isOpen && <p className="answer">{answer}</p>}
    </div>
  );
};

export default FAQItem;
