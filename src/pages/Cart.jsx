import { useSelector, useDispatch } from "react-redux";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart
} from "../features/cart/cartSlice";

import { Link } from "react-router-dom";

function Cart() {

  const dispatch = useDispatch();

  const cartItems = useSelector(
    state => state.cart.cartItems
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (cartItems.length === 0) {

    return (

      <div className="min-h-[70vh] flex flex-col justify-center items-center">

        <h1 className="text-3xl font-bold mb-4">
          Your Cart is Empty
        </h1>

        <p className="text-gray-500 mb-6">
          Add some products to your cart.
        </p>

        <Link
          to="/products"
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Shop Now
        </Link>

      </div>
    );
  }

  return (

    <div className="max-w-6xl mx-auto px-6 py-12">

      <h1 className="text-4xl font-bold mb-10">
        Shopping Cart
      </h1>

      <div className="space-y-5">

        {cartItems.map(item => (

          <div
            key={item.id}
            className="bg-white p-5 rounded-xl shadow-md flex flex-col md:flex-row items-center gap-6"
          >

            <img
              src={item.image}
              alt={item.name}
              className="w-28 h-28 object-cover rounded-lg"
            />

            <div className="flex-1">

              <h2 className="text-xl font-bold">
                {item.name}
              </h2>

              <p className="text-gray-500">
                ₹{item.price} per item
              </p>

            </div>

            <div className="flex items-center gap-4">

              <button
                onClick={() => dispatch(decreaseQuantity(item.id))}
                className="bg-gray-200 w-9 h-9 rounded-lg text-xl"
              >
                -
              </button>

              <span className="font-bold text-lg">
                {item.quantity}
              </span>

              <button
                onClick={() => dispatch(increaseQuantity(item.id))}
                className="bg-gray-200 w-9 h-9 rounded-lg text-xl"
              >
                +
              </button>

            </div>

            <div className="font-bold text-lg text-blue-600">
              ₹{item.price * item.quantity}
            </div>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
            >
              Remove
            </button>

          </div>

        ))}

      </div>

      <div className="bg-slate-900 text-white p-8 rounded-xl mt-10">

        <h2 className="text-2xl font-bold mb-5">
          Cart Summary
        </h2>

        <div className="flex justify-between mb-3">
          <span>Total Products:</span>
          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between text-xl font-bold border-t border-gray-600 pt-4">
          <span>Total Amount:</span>
          <span>₹{totalAmount}</span>
        </div>

        <button
          onClick={() => dispatch(clearCart())}
          className="mt-6 bg-red-500 px-5 py-3 rounded-lg hover:bg-red-600"
        >
          Clear Cart
        </button>

      </div>

    </div>
  );
}

export default Cart;