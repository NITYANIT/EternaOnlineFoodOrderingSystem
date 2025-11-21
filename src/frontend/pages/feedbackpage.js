import React, { useState } from 'react';
import axios from 'axios';
import './feedbackpage.css'

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  
const handleSubmit = async (e) => {
   e.preventDefault();
   
   const data = {
    rating,
    feedback
  };
  try {
    await fetch('http://localhost:8080/feedback', {
       method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    console.log({ rating, feedback });
    setSubmitted(true);
    
  } catch (err) {
    alert("Failed to submit feedback. Please try again.");
    console.error(err);
  }
}
  return (
    <div className="feedback-container">
      {!submitted ? (
        <div className="feedback-card">
          <h2>Rate your experience</h2>
          <p>
            We highly value your feedback! Kindly take a moment to rate your experience
            and provide us with your valuable feedback.
          </p>

          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <span
                key={i}
                className={`star ${hover >= i + 1 || rating >= i + 1 ? 'filled' : ''}`}
                onClick={() => setRating(i + 1)}
                onMouseEnter={() => setHover(i + 1)}
                onMouseLeave={() => setHover(0)}
              >
                ★
              </span>
            ))}
          </div>

          <textarea
            placeholder="Tell us about your experience!"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
          />
          <button onClick={handleSubmit}>Send</button>
        </div>
      ) : (
        <div className="thank-you-card">
          <h2>Thank You!</h2>
          <p>Your response has been received.</p>
          <p>Thank you for reaching out to us! We will get back to you soon.</p>
          <p>— Eterna Foods</p>
          <button onClick={() => window.location.href = "/"}>Return to Home</button>
        </div>
      )}
    </div>
  );
};

export default Feedback;
