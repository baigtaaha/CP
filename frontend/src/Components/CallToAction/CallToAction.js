import React from "react";
import "./CallToAction.css";
import { toast } from "react-toastify";

const CallToAction = () => {
  const notify_form = () => {
      toast("navigate to form page");
    };
  return (
    <div className="cta">
      <div className="cta-heading">
        <h1>Ready to get started?</h1>
        <p>Join PathFinder today and embark on your journey to success!</p>
      </div>
      <div className="cta-button">
        <button onClick={notify_form}>Get Started</button>
      </div>
    </div>
  );
};

export default CallToAction;
