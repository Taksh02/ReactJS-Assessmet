import { useEffect, useState } from "react";
import { fetchProducts } from "../services/api";
import { useDashboard } from "../context/DashboardContext";
import Card from "../components/ui/Card";

const Products = () => {
  const [products, setProducts] = useState([]);
  const { loading, setLoading, error, setError } = useDashboard();

  useEffect(() => {
    const getProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetchProducts();
        setProducts(res.data);
      } catch (err) {
        setError("Failed to fetch products");
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{color:"red"}}>{error}</p>;

  return (
    <Card title="Products List">
      {products.slice(0, 5).map((product) => (
        <p key={product.id}>{product.title}</p>
      ))}
    </Card>
  );
};

export default Products;