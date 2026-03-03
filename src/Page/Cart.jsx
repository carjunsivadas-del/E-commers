import { useContext } from "react";
import { CartContext } from "../Context/CartContext";

function Cart() {

  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div className="container mt-5">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <h4>Cart is empty</h4>
      ) : (
        cart.map(item => (
          <div key={item.id} className="border p-3 mb-2">
            <h5>{item.title}</h5>
            <p>₹ {item.price}</p>
            <button
              className="btn btn-sm btn-danger"
              onClick={() => removeFromCart(item.id)}
            >
              Remove
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default Cart;