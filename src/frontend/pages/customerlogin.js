import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // for navigation
import '../customerlogin.css';

function CustomerLogin({ selectedItem }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? 'login' : 'signup';

    try {
      const response = await fetch(`http://localhost:8080/customer/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        alert(`${isLogin ? 'Login' : 'Signup'} successful!`);
       
         localStorage.setItem('currentUser', JSON.stringify({ email }));
        // Store selected item in localStorage (or global state)
        if (selectedItem) {
          const userCartKey = `cartItems_${email}`;
          const existingCart = JSON.parse(localStorage.getItem(userCartKey)) || [];
          existingCart.push(selectedItem);
          localStorage.setItem(userCartKey, JSON.stringify(existingCart));

        }
         navigate('/menu');
        // navigate('/cart');
      } else {
        alert(data.message || 'Something went wrong');
      }
    } catch (error) {
      alert('Server error: ' + error.message);
    }
  };

  return (
    <div className="container">
      <div className="login-container">
        <h1 className="restaurant-title">Eterna Foods</h1>
        <h2>{isLogin ? 'Customer Login' : 'Customer Signup'}</h2>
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
          <button type="submit">{isLogin ? 'Login' : 'Signup'}</button>
          <button type="button" onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? 'Go to Signup' : 'Go to Login'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default CustomerLogin;
