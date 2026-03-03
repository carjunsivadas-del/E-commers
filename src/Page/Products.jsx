import { useEffect, useState } from "react";
import { getAllProducts } from "../Services/api";
import ProductCard from "../Components/ProductCard";

function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getAllProducts().then(res => setProducts(res.data));
  }, []);

  return (
    <div className="container mt-4">
      <div className="row">
        {products.map(product => (
          <ProductCard key={product.id} product={product}/>
        ))}
      </div>
    </div>
  );
}

export default Products;