function ProductCard({ product }) {
  const formatPrice = (price) => {
    const newPrice = price * 100;
    return newPrice.toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });
  };

  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title}</h3>
      <p>{product.category}</p>
      <div className="price-rating">
        <span>{formatPrice(product.price)}</span>
        <span>⭐ {product.rating?.rate}</span>
      </div>
    </div>
  );
}

export default ProductCard;