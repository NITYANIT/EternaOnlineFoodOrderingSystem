// src/components/HeroSection.js
import React from 'react';
import '../Herosection.css';//veryimportant to note about the relative pth.for../herosecton
import  Navbar from '../Navbar.js';
import Footer from '../Footer.js';

import { useNavigate } from 'react-router-dom'; 

const Herosection = () => {
  const navigate = useNavigate();
  
  const handleOrderClick = () => {
    alert(`Kindly sign in .`);
    navigate("/customer-login");
  };

  return (
    <div className="hero">
      <video src="/video.mp4" autoPlay loop muted/>
      <div class="overlay">
      <div class="content">
            <Navbar/>
           <h1>Welcome to ETERNA Foods</h1>
           <p>The taste you’ve been waiting for is here!</p>
           <button className="order-button" onClick={handleOrderClick}>Order Now</button>
           
      </div>
      <Footer/>
      </div>
      
    </div>
  );
};

export default Herosection;
