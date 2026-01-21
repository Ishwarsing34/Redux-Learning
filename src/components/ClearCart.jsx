import { useDispatch } from "react-redux";
import "./CartButtons.css";
import { clearAllItems } from "../redux/slice";

const ClearCart = () => {
    const dispatch = useDispatch();
  return (
    <button className="clear-btn" onClick={()=>dispatch(clearAllItems())}>
      Clear cart
    </button>
  );
};

export default ClearCart;
