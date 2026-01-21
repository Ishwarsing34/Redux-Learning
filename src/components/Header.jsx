import { useSelector } from "react-redux";
import "./Header.css";
import { Link } from "react-router-dom";

const Header = () => {
    const cartSelector = useSelector((state) => state.cart.items)
    console.log(cartSelector)

    return (
        <nav className="navbar">
            <h2 className="logo">MyShop</h2>

            <ul className="nav-links">
                <li className="home">
                    <Link to="/">
                        Home
                    </Link>
                </li>

                <Link to="/cart">
                    <li className="cart">
                        🛒
                        <span className="cart-count">{cartSelector.length ? cartSelector.length : 0}</span>
                    </li>
                </Link>

            </ul>
        </nav>
    );
};

export default Header;
