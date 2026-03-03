import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  // ✅ Convert to higher Indian price format
  const formatPrice = (price) => {
    const newPrice = Number(price) * 100; // increase price
    return newPrice.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });
  };

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1>Product Listing</h1>
          <p>Assessment 10 - API + Components + Responsive UI</p>
        </div>
        <h2 className="total">Total: {cart.length}</h2>
      </div>

      <div className="products-container">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="category">{product.category}</p>

            <div className="price-rating">
              <span className="price">
                {formatPrice(product.price)}
              </span>
              <span className="rating">
                ⭐ {product.rating?.rate}
              </span>
            </div>

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;