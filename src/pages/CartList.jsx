import { useDispatch, useSelector } from "react-redux";
import { removeItems } from "../redux/slice";
import "./CartList.css";

const CartList = () => {
  const dispatch = useDispatch();
  const cartSelector = useSelector((state) => state.cart.items);

  if (cartSelector.length === 0) {
    return (
      <div className="cart-container">
        <h2>Your cart is empty 🛒</h2>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <h2>Your Cart Items</h2>

      {cartSelector.map((item) => (
        <div className="cart-item" key={item.id}>
          <img src={item.thumbnail} alt={item.title} />

          <div className="cart-details">
            <h4>{item.title}</h4>
            <p>₹ {item.price}</p>
          </div>

          <button
            className="remove-btn"
            onClick={() => dispatch(removeItems(item))}
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default CartList;
