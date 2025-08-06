import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, Link } from "react-router-dom";
import Products from "./components/Products";
import Cart from "./components/Cart";
import "./App.css";

function App() {
  return (
    <Router>
      <div className="app-container">
        <nav className="navbar">
          <Link to="/" className="nav-logo">
            E-Shop
          </Link>
          <Link to="/cart" className="nav-link">
            Cart
          </Link>
        </nav>
        <Routes>
          <Route path="/" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        <footer className="footer">
          <p>&copy; 2025 E-Shop. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
