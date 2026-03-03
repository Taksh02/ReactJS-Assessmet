import ProductCard from "./ProductCard";

function ProductList({ products }) {
  return (
    <div className="products-container">
      {products.length === 0 ? (
        <h2>No Products Found</h2>
      ) : (
        products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))
      )}
    </div>
  );
}

export default ProductList;