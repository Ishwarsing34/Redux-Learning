import { useDispatch, useSelector } from "react-redux";
import "./Product.css";
import { addItem, removeItems } from "../redux/slice";
import { useEffect} from "react";
import { fetchProducts } from "../redux/productSlice";

const Product = () => {
    const dispatch = useDispatch();

    const cartSelector = useSelector((state) => state.cart.items)
    // const [addedItems, setAddedItems] = useState([]);

    const { items, status, error } = useSelector(
        (state) => state.products
    );

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    if (status === "loading") {
        return <h2 style={{ textAlign: "center" }}>Loading products...</h2>;
    }

    if (status === "failed") {
        return <h2 style={{ textAlign: "center" }}>{error}</h2>;
    }
    // const removeAdd = (item,id) => {
    //     dispatch(removeItems(item));

    //     // setAddedItems((prev) => {
    //     //     // safety check (optional but helpful)
    //     //     // if (!Array.isArray(prev)) return [];

    //     //     return prev.filter((itemId) => itemId !== id);
    //     // });
    // };


    // const handleAdd = (item, id) => {
    //     // console.log(item)
    //     dispatch(addItem(item));

    //     setAddedItems((prev) => ({
    //         ...prev,
    //         [id]: true,
    //     }));
    // };

    return (
        <div className="products">
            {items.map((item) => (
                <div className="card" key={item.id}>
                    <img src={item.thumbnail} alt={item.title} />

                    <h3>{item.title}</h3>
                    <p>₹ {item.price}</p>

                    {/* {addedItems[item.id] ? (
                        <button className="is-added-btn" onClick={() => removeAdd(item, item.id)}>
                            Remove From Cart
                        </button>
                    ) : (
                        <button
                            className="add-btn"
                            onClick={() => handleAdd(item, item.id)}
                        >
                            Add to Cart
                        </button>
                    )} */}

                    {
                        cartSelector.find(cartItem => cartItem.id === item.id)
                            ? (
                                <button className="is-added-btn" onClick={()=>dispatch(removeItems(item))}>
                                  Remove from Cart
                                </button>
                            )
                            : (
                                <button
                                    className="add-btn"
                                    onClick={() => dispatch(addItem(item))}
                                >
                                    Add to Cart
                                </button>
                            )
                    }


                </div>
            ))}
        </div>
    );
};

export default Product;
