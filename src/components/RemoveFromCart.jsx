import { useDispatch } from "react-redux";
import "./CartButtons.css";
import { removeItems } from "../redux/slice";

const RemoveFromCart = () => {
    const dispatch = useDispatch();
  return (
    <button className="remove-btn"
    onClick={()=>dispatch((removeItems()))}>
      Remove from cart
    </button>
  );
};

export default RemoveFromCart;
