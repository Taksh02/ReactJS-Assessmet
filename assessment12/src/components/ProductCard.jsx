import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  const price = (product.price * 100).toFixed(0);

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p className="category">{product.category}</p>

      <div className="price-rating">
        <span>₹ {price}</span>
        <span>⭐ {product.rating?.rate}</span>
      </div>

      <div className="btn-group">
        <Link to={`/product/${product.id}`}>
          <button className="view-btn">View</button>
        </Link>

        <button
          className="add-btn"
          onClick={() => addToCart(product)}
        >
          Add
        </button>
      </div>
    </div>
  );
}

export default ProductCard;