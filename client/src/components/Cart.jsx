import React, { useState, useEffect } from "react";
import axios from "axios";

function Cart() {
  const [cart, setCart] = useState({ items: [] });
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Fetch cart
    axios
      .get("http://localhost:5000/api/cart/user123")
      .then((response) => setCart(response.data))
      .catch((error) => console.error(error));

    // Fetch products for details
    axios
      .get("http://localhost:5000/api/products")
      .then((response) => setProducts(response.data))
      .catch((error) => console.error(error));
  }, []);

  const getProductDetails = (productId) => {
    return products.find((product) => product._id === productId) || {};
  };

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>
      {cart.items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.items.map((item) => {
            const product = getProductDetails(item.productId);
            return (
              <div key={item.productId} className="cart-item">
                <div>
                  <h3>{product.name}</h3>
                  <p className="cart-item-details">
                    ${product.price} x {item.quantity}
                  </p>
                </div>
                <p className="cart-item-total">
                  ${(product.price * item.quantity).toFixed(2)}
                </p>
              </div>
            );
          })}
          <button className="checkout-button">Proceed to Checkout</button>
        </div>
      )}
    </div>
  );
}

export default Cart;
