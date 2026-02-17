import React, { useState } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import OrderContextProvider from "./components/myOrders/OrderContext";
import Home from "./components/home/Home";
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
import Contact from "./components/contact/Contact";
import Menu from "./components/home/Menu";
import Cart from "./components/cart/Cart";
import Shipping from "./components/cart/Shipping";
import Login from "./components/login/Login";
import Profile from "./components/profile/Profile";
import MyOrders from "./components/myOrders/MyOrders";
import OrderDetails from "./components/myOrders/OrderDetails";
import About from "./components/about/About";

import "./styles/app.scss";
import "./styles/header.scss";
import "./styles/home.scss";
import "./styles/founder.scss";
import "./styles/menu.scss";
import "./styles/footer.scss";
import "./styles/contact.scss";
import "./styles/cart.scss";
import "./styles/shipping.scss";
import "./styles/login.scss";
import "./styles/profile.scss";
import "./styles/table.scss";
import "./styles/orderDetails.scss";
import "./styles/about.scss";

// Import your local images from the assets folder
import classicBurgerImg from "./assets/burger1.png"; 
import cheeseBurgerImg from "./assets/burger2.png"; 
import veggieBurgerImg from "./assets/burger3.png";
import chickenBurgerImg from "./assets/bg.jpg";
import specialBurgerImg from "./assets/burger2.png";

// Define your product data here
const products = [
  {
    id: 1,
    title: "Classic Burger",
    description: "A timeless classic with a juicy patty, fresh lettuce, tomato, and cheese.",
    price: 199,
    img: classicBurgerImg
  },
  {
    id: 2,
    title: "Cheeseburger",
    description: "Our signature patty with a double layer of melted cheddar cheese.",
    price: 230,
    img: cheeseBurgerImg
  },
  {
    id: 3,
    title: "Veggie Supreme",
    description: "A delicious plant-based patty with avocado, onions, and our special sauce.",
    price: 200,
    img: veggieBurgerImg
  },
  {
    id: 4,
    title: "Chicken Burger",
    description: "Grilled chicken breast, crisp lettuce, and a tangy mayo.",
    price: 250,
    img: chickenBurgerImg
  },
  {
    id: 5,
    title: "Special Burger",
    description: "A delicious blend of all our veggies and patties, a burger for all types of taste",
    price: 300,
    img: specialBurgerImg
  }
];

function App() {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (productId) => {
    const productToAdd = products.find(p => p.id === productId);
    if (productToAdd) {
      setCartItems((prevItems) => {
        const itemExists = prevItems.find(item => item.id === productId);
        if (itemExists) {
          return prevItems.map(item =>
            item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
          );
        } else {
          return [...prevItems, { ...productToAdd, quantity: 1 }];
        }
      });
    }
  };

  const orderContextValue = {
    products,
    cartItems,
    addToCart,
  };

  return (
    <OrderContextProvider products={products}>
      <Router>
        <Header isAuthenticated={false} />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/login" element={<Login />} />
          <Route path="/me" element={<Profile />} />
          <Route path="/myorders" element={<MyOrders />} />
          <Route path="/order/:id" element={<OrderDetails />} />
        </Routes>
        <Footer />
      </Router>
    </OrderContextProvider>
  );
}

export default App;