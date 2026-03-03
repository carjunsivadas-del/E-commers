import { Link } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

function Navbar() {
  const { cart } = useContext(CartContext);
  const itemCount = cart.length;

  return (
    <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
      <div className="container">
        <Link className="navbar-brand" to="/">MyShop</Link>

        <div>
          <Link className="nav-link text-white" to="/products">Products</Link>
          <Link className="nav-link text-white" to="/about">About</Link>
          <Link className="nav-link text-white" to="/contact">Contact</Link>
          <Link className="nav-link text-warning" to="/cart">
            🛒 Cart {itemCount > 0 && `(${itemCount})`}
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;