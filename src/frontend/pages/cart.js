// import React, { useEffect, useState } from 'react';
// import '../cart.css';

// function Cart() {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const saved = localStorage.getItem('cartItems');
//     if (saved) {
//       try {
//         const parsedItems = JSON.parse(saved);
//         setCartItems(parsedItems);
//         console.log("Loaded cart items:", parsedItems);
//       } catch (err) {
//         console.error("Error parsing cartItems from localStorage:", err);
//       }
//     } else {
//       console.log("No items found in localStorage.");
//     }
//   }, []);

//   return (
//     <div className="cart-container">
//       <h2>Your Cart</h2>
//       {cartItems.length === 0 ? (
//         <p>No items in cart.</p>
//       ) : (
//         <ul className="cart-list">
//           {cartItems.map((item, index) => (
//             <li key={index} className="cart-item">
//               <span className="item-name">{item.name}</span>
//               <span className="item-price">₹{item.price}</span>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default Cart;



// import React, { useEffect, useState } from 'react';
// import '../cart.css';

// function Cart(item) {
//   const [cartItems, setCartItems] = useState([]);

//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem('currentUser'));
//     if (!user) {
//        alert("Please log in to add items to your cart.");
//       return;
//     }

//       const userCartKey = `cartItems_${user.email}`;
//      const existingCart = JSON.parse(localStorage.getItem(userCartKey)) || [];
//      const updatedCart = [...existingCart, item];
//      localStorage.setItem(userCartKey, JSON.stringify(updatedCart));
  
//   }, []);

//   return (
//     <div>
//       <h2>Your Cart</h2>
//       {cartItems.length === 0 ? (
//         <p>No items in cart.</p>
//       ) : (
//         <ul>
//           {cartItems.map((item, idx) => (
//             <li key={idx}>{item.name} - ₹{item.price}</li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default Cart;



// src/pages/Cart.js
import React, { useEffect, useState } from 'react';
import '../cart.css';

function Cart() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    console.log("Current user:", user);

    if (!user) {
      alert("Please log in to view your cart.");
      return;
    }

    const userCartKey = `cartItems_${user.email}`;
    console.log("Cart Key:", userCartKey);
    const existingCart = JSON.parse(localStorage.getItem(userCartKey)) || [];
    console.log("Loaded cart items:", existingCart);
    setCartItems(existingCart);
  }, []);

  return (
    <div className="cart-container">
      <h2>Your Cart 🛒</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <ul>
          {cartItems.map((item, idx) => (
            <li key={idx}>
              {item.name} - ₹{item.price}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Cart;
