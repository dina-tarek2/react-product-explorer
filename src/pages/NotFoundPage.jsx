import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-yellow-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-md p-10 text-center max-w-md w-full">
        {/* <h1 className="text-7xl font-bold text-yellow-500">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-semibold">
          Page Not Found
        </h2>

        <p className="mt-2 text-gray-600">
          Sorry, the page you're looking for doesn't exist.
        </p> */}

        <h1 className="text-7xl">🛍️</h1>

        <h2 className="text-3xl font-bold mt-4">Oops!</h2>

        <p className="text-gray-500 mt-2">
          We couldn't find the page you're looking for.
        </p>

        <Link
          to="/"
          className="inline-block mt-6 px-6 py-3 rounded-xl bg-yellow-400 hover:bg-yellow-500 transition"
        >
          Back to Products
        </Link>
      </div>
    </div>
  );
}
