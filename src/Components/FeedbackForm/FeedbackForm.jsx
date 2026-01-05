import React, { useState } from "react";

import "./FeedbackForm.css";

const FeedbackButton = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Sticky Feedback Button */}
      <button className="feedback-button-rotate" onClick={() => setOpen(true)}>
        Feedback
      </button>

      {/* Simple Popup Modal */}
      {open && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            // width: "100vw",
            height: "100vh",
            background: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          onClick={() => setOpen(false)}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              width: "300px",
              textAlign: "center",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="feedback-modal-header">Submit Feedback</h3>
            <textarea
              className="feedback-modal-textarea"
              placeholder="Your feedback..."
              style={{ width: "100%", height: "80px", marginBottom: "10px" }}
            ></textarea>
            <button className="feedback-button" onClick={() => setOpen(false)}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FeedbackButton;
