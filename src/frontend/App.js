// src/App.js
import React, { useEffect} from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Herosection from './components/Herosection';

import RestaurantLogin from './pages/restaurantlogin';
import CustomerLogin from './pages/customerlogin';
import Feedback from './pages/feedbackpage';
import Contact from './pages/contactpage';

import Menu from './pages/menu';

import './App.css';

import Cart from './pages/cart';



function App() {
  return (
    <div className="App">
    <Router>
      
      <Routes>
        <Route path="/" element={<Herosection />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/restaurant-login" element={<RestaurantLogin />} />
        <Route path="/customer-login" element={<CustomerLogin />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/feedback" element={<Feedback/>} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
      
    </Router>
    </div>
  );
}

export default App;
