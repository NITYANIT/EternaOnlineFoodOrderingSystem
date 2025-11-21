import React, { useState } from 'react';
import axios from 'axios';
import '../restaurantlogin.css';  

function RestaurantLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async(e) => {
    e.preventDefault();
    // Add your login logic here
    try {
      const response = await axios.post('http://localhost:8080/restaurant/login', {
        email,
        password,
      });
      console.log(setMsg(response.data.message));  // Login successful
      localStorage.setItem('token', response.data.token); // Save JWT
    } catch (error) {
      setMsg(error.response?.data?.message || 'Login failed');
    }
    alert(`Restaurant login with Email: ${email}`);
  };

  return (
    <div className='container'>
    <div className="login-container">

      <h1 className="restaurant-title">Eterna Foods</h1>
      <h2>Restaurant Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>Email:</label>
        <input 
          type="email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
        />
        <label>Password:</label>
        <input 
          type="password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
        />
        <button type="submit">Login</button>
      </form>
    </div>
    </div>
  );
}

export default RestaurantLogin;




