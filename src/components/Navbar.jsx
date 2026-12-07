import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {

  const cartItems = useSelector(
    state => state.cart.cartItems
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (

    <nav className="bg-slate-900 text-white px-8 py-5 shadow-lg">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <Link to="/" className="text-2xl font-bold text-blue-400">
          ShopEase
        </Link>

        <div className="flex gap-8 items-center font-medium">

          <Link to="/" className="hover:text-blue-400">
            Home
          </Link>

          <Link to="/products" className="hover:text-blue-400">
            Products
          </Link>

          <Link to="/about" className="hover:text-blue-400">
            About
          </Link>

          <Link
            to="/cart"
            className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Cart ({totalItems})
          </Link>
          <Link
            to="/login"
            className="bg-green-600 px-4 py-2 rounded-lg hover:bg-green-700"
          >
            Login
          </Link>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;