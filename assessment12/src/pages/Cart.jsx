import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function Cart() {
  const { cart } = useContext(CartContext);

  return (
    <div className="cart-container">
      <h2>Cart Items</h2>

      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className="cart-card">
            
            {/* Product Image */}
            <img
              src={item.image}
              alt={item.title}
              className="cart-image"
            />

            {/* Product Details */}
            <div className="cart-details">
              <h4>{item.title}</h4>
              <p>₹ {(item.price * 100).toFixed(0)}</p>
            </div>

          </div>
        ))
      )}
    </div>
  );
}

export default Cart;