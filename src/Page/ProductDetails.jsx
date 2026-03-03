import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import { getSingleProduct } from "../Services/api";
import { CartContext } from "../Context/CartContext";

function ProductDetail() {

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    getSingleProduct(id).then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <h2>Loading...</h2>;

  return (
    <div className="container mt-5">
      <div className="row">
        <div className="col-md-5">
          <img src={product.image} width="100%"/>
        </div>

        <div className="col-md-7">
          <h2>{product.title}</h2>
          <h3>₹ {product.price}</h3>
          <p>{product.description}</p>
          <button
            className="btn btn-success"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;