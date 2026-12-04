import { Link } from "react-router-dom";

function Home() {

  return (

    <div className="min-h-[80vh] flex items-center justify-center bg-gradient-to-r from-slate-900 to-blue-800 text-white px-6">

      <div className="text-center max-w-2xl">

        <h1 className="text-5xl font-bold mb-6">
          Welcome to ShopEase
        </h1>

        <p className="text-lg text-gray-200 mb-8">
          Discover amazing products at affordable prices.
          Shop your favourite products with the best experience.
        </p>

        <Link
          to="/products"
          className="inline-block bg-blue-500 px-8 py-3 rounded-lg font-bold hover:bg-blue-600"
        >
          Explore Products
        </Link>

      </div>

    </div>
  );
}

export default Home;