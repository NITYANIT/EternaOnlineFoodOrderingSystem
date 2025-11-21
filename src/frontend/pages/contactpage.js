// import React from 'react';
// import './contactpage.css';

// const Contact = () => {
//    function handlesubmit(){
//     alert("Thanks! Your information has been submitted. We'll get in touch with you soon.");
//    }


//   return (
//     <div className="contact-page">
//       <div className="contact-top">
//         <div className="contact-box">
//           <h3>Get In Touch</h3>
//           <p>📞: (123) 456-7890</p>
//           <p>✉️: <a href="mailto:HabibiFoods@email.com">EternaHeights@email.com</a></p>
//         </div>
//         <div className="contact-box">
//           <h3>Our Location</h3>
//           <p>Shimoga , Bangalore <br />Karnataka, 124107</p>
//         </div>
//         <div className="contact-box">
//           <h3>24x7 Support</h3>
//           <p>Dial to</p>
//           <p className="support-number">1234 567 890</p>
//         </div>
//       </div>

//       <div className="contact-bottom">
//         <iframe
//           title="map"
//           src="https://maps.google.com/maps?q=New%20York%20University&t=&z=13&ie=UTF8&iwloc=&output=embed"
//           frameBorder="0"
//         ></iframe>

//         <form>
//           <input type="text" placeholder="Name" required />
//           <input type="email" placeholder="E-mail" required />
//           <textarea placeholder="Message" rows="5" required></textarea>
//           <button type="submit" onClick={handlesubmit}>Submit</button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Contact;





import React, { useState } from 'react';
import './contactpage.css';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
     try {
    const response = await fetch('http://localhost:8080/contact/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (!response.ok) {
      throw new Error('Submission failed');
    }

    alert("Thanks! Your information has been submitted. We'll get in touch with you soon.");
    setFormData({ name: '', email: '', message: '' }); // Clear form
  } catch (error) {
    alert('Failed to submit. Please try again.');
  }
  };

  return (
    <div className="contact-page">
      <div className="contact-top">
        <div className="contact-box">
          <h3>Get In Touch</h3>
          <p>📞: (123) 456-7890</p>
          <p>✉️: <a href="mailto:EternaHeights@email.com">EternaHeights@email.com</a></p>
        </div>
        <div className="contact-box">
          <h3>Our Location</h3>
          <p>Shimoga, Bangalore<br />Karnataka, 124107</p>
        </div>
        <div className="contact-box">
          <h3>24x7 Support</h3>
          <p>Dial to</p>
          <p className="support-number">1234 567 890</p>
        </div>
      </div>

      <div className="contact-bottom">
        <iframe
          title="map"
          src="https://maps.google.com/maps?q=New%20York%20University&t=&z=13&ie=UTF8&iwloc=&output=embed"
          frameBorder="0"
        ></iframe>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="email"
            placeholder="E-mail"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <textarea
            name="message"
            placeholder="Message"
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>
          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
