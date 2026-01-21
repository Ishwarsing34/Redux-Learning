import { BrowserRouter, Route,Routes } from "react-router-dom";
import Header from "./components/Header";
import Product from "./components/Product";
import "./index.css";
import CartList from "./pages/CartList";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />


        <Routes>
          <Route path="/" element={<Product />} />
          <Route path="/cart" element={<CartList />} />
        </Routes>

      </BrowserRouter>
    </>
  );
}

export default App;
