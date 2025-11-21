// // src/pages/Menu.js
// import React, { useState } from "react";
// import "../menu.css";
// import { useNavigate } from 'react-router-dom';

// const foodList = [
//   {
//     name: "Pizza",
//     price: 180,
//     image: "/images/pizza.png",
//     rating: 4,
//   },
//   {
//     name: "Noodles",
//     price: 220,
//     image: "/images/noodles.png",
//     rating: 4,
//   },
//   {
//     name: "Cheese Burst Pizza",
//     price: 150,
//     image: "/images/pizza2.png",
//     rating: 4,
//   },
//   {
//     name: "Burger",
//     price: 150,
//     image: "/images/burger.png",
//     rating: 4,
//   },
//   {
//     name: "Hyderabadi Biryani",
//     price: 150,
//     image: "/images/hydbiryani.png",
//     rating: 4,
//   },
//   {
//     name: "Chicken 65",
//     price: 150,
//     image: "/images/chicken65.png",
//     rating: 4,
//   },
//   {
//     name: "Chicken Lollipop",
//     price: 150,
//     image: "/images/lollipop.png",
//     rating: 4,
//   },
//   {
//     name: "Shawarma",
//     price: 150,
//     image: "/images/shawarma.png",
//     rating: 4,
//   },
//   {
//     name: "Veg Manchurian",
//     price: 150,
//     image: "/images/manchu.png",
//     rating: 4,
//   },
//   {
//     name: "Cheese Dosa",
//     price: 150,
//     image: "/images/chdosa.png",
//     rating: 4,
//   },
//   {
//     name: "Fish Biryani",
//     price: 150,
//     image: "/images/fishbiryani.png",
//     rating: 4,
//   },
  

// ];

// const Menu = () => {
//   const [query, setQuery] = useState("");

//   const filteredList = foodList.filter((item) =>
//     item.name.toLowerCase().includes(query.toLowerCase())// includes() = checks if name contains search string
// // toLowerCase() = makes search case-insensitive
//   );
//    const navigate = useNavigate();
//    const handle = (item) => {
//   const currentUser = JSON.parse(localStorage.getItem('currentUser'));

//   if (!currentUser) {
//     alert("Please login or sign up first.");
//      navigate("/customer-login");
//     return;
//   }

//   const userCartKey = `cartItems_${currentUser.email}`;
//   const existingCart = JSON.parse(localStorage.getItem(userCartKey)) || [];
//   existingCart.push(item);
//   localStorage.setItem(userCartKey, JSON.stringify(existingCart));
//   alert("Item added to cart!");
 

//   };
//   return (
//     <div className="menu-container">
//       <h2>Tasty food for you....!</h2>
//       <div className="search-bar">
//         <input
//           type="text"
//           placeholder="Search for food..."
//           value={query}
//           onChange={(e) => setQuery(e.target.value)}
//         />
//         <button>Search</button>
//       </div>

//       <div className="menu-grid">
//         {filteredList.map((food, index) => (
//           <div key={index} className="menu-card">
//             <img src={food.image} alt={food.name} />
//             <h3>{food.name}</h3>
//             <p>Yummy & Delicious !</p>
//             <div className="card-bottom">
//               <span>₹{food.price.toFixed(2)}</span>
//              <button onClick={() => handle({ name: "Pizza", price: 150 })}>
//   Add to Cart
// </button>

//             </div>
//             <div className="stars">★★★★☆</div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Menu;



// src/pages/Menu.js
import React, { useState } from "react";
import "../menu.css";
import { useNavigate } from 'react-router-dom';

const foodList = [
  {
    name: "Pizza",
    price: 200,
    image: "/images/pizza.png",
    rating: 4,
  },
  {
    name: "Noodles",
    price: 70,
    image: "/images/noodles.png",
    rating: 4,
  },
  {
    name: "Cheese Burst Pizza",
    price: 300,
    image: "/images/pizza2.png",
    rating: 4,
  },
  {
    name: "Burger",
    price: 100,
    image: "/images/burger.png",
    rating: 4,
  },
  {
    name: "Hyderabadi Biryani",
    price: 150,
    image: "/images/hydbiryani.png",
    rating: 4,
  },
  {
    name: "Chicken 65",
    price: 70,
    image: "/images/chicken65.png",
    rating: 4,
  },
  {
    name: "Chicken Lollipop",
    price: 150,
    image: "/images/lollipop.png",
    rating: 4,
  },
  {
    name: "Shawarma",
    price: 100,
    image: "/images/shawarma.png",
    rating: 4,
  },
  {
    name: "Veg Manchurian",
    price: 70,
    image: "/images/manchu.png",
    rating: 4,
  },
  {
    name: "Cheese Dosa",
    price: 110,
    image: "/images/chdosa.png",
    rating: 4,
  },
  {
    name: "Fish Biryani",
    price: 350,
    image: "/images/fishbiryani.png",
    rating: 4,
  },
];

const Menu = () => {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const filteredList = foodList.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  const handleAddToCart = (item) => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
      alert("Please login or sign up first.");
      navigate("/customer-login");
      return;
    }
    
    const userCartKey = `cartItems_${currentUser.email}`;
    const existingCart = JSON.parse(localStorage.getItem(userCartKey)) || [];
    console.log("Adding item:", item);
    existingCart.push(item);
    localStorage.setItem(userCartKey, JSON.stringify(existingCart));
    alert(`${item.name} added to  ${currentUser.email}'s cart!`);
  };
  function handlehomebut(){
      navigate("/");
  }
   function handlecartbut(){
      navigate("/cart");
   }
  return (
    <div className="menu-container">
      <button className="homebutton" onClick={handlehomebut}>🏠Home</button>
      <button className="cartbutton" onClick={handlecartbut}>🛒Cart</button>
      <h2>Tasty food for you....!</h2>
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search for food..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button>Search</button>
      </div>

      <div className="menu-grid">
        {filteredList.map((food, index) => (
          <div key={index} className="menu-card">
            <img src={food.image} alt={food.name} />
            <h3>{food.name}</h3>
            <p>Yummy & Delicious !</p>
            <div className="card-bottom">
              <span>₹{food.price.toFixed(2)}</span>
              <button onClick={() => handleAddToCart(food)}>
                Add to Cart
              </button>
            </div>
            <div className="stars">★★★★☆</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
