import { useDispatch } from "react-redux";
import "./AddtoCart.css";
import { addItem } from "../redux/slice";

const AddtoCart = () => {

    const dispatch = useDispatch();

  return <button className="add-btn" onClick={()=>{dispatch(addItem())}}>Add to Cart</button>;
};

export default AddtoCart;
