import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

function ProductCard({ product }) {
  const { addToCart, cart } = useContext(CartContext);
  const already = cart.find(p => p.id === product.id);

  return (
    <div className="col-md-3 mb-4">
      <div className="card h-100 text-center">
        <img src={product.image} className="card-img-top" height="200"/>

        <div className="card-body">
          <h6>{product.title}</h6>
          <h5>₹ {product.price}</h5>

          <Link to={`/product/${product.id}`} className="btn btn-primary me-2">
            View Details
          </Link>
          <button
            className="btn btn-success"
            onClick={() => addToCart(product)}
            disabled={already}
          >
            {already ? 'In Cart' : 'Add'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;