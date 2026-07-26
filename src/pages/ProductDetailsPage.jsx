import { useNavigate, useParams } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Rating from "../utils/Rating";
import { useProduct } from "../hooks/useProduct";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { product, loading, error } = useProduct(id);

  if (loading) {
    return (
      <div className="min-h-screen bg-yellow-100 flex items-center justify-center">
        <p className="text-xl font-semibold text-gray-600">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-yellow-100 flex items-center justify-center">
        <p className="text-red-500 text-lg">{error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-yellow-100 p-6">

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-gray-700 hover:text-black mb-6 transition"
      >
        <FaArrowLeft />
        Back to Products
      </button>

      <div className="max-w-6xl mx-auto bg-white rounded-3xl shadow-lg overflow-hidden">

        <div className="grid grid-cols-1 lg:grid-cols-2">

          {/* Image */}

          <div className="flex justify-center items-center p-10 bg-gray-50">

            <img
              src={product.image}
              alt={product.title}
              className="h-96 object-contain hover:scale-105 transition-transform duration-300"
            />

          </div>

          {/* Details */}

          <div className="p-10 flex flex-col justify-center">

            <span className="w-fit bg-yellow-200 text-yellow-800 px-4 py-1 rounded-full text-sm font-medium">
              {product.category}
            </span>

            <h1 className="text-4xl font-bold mt-5 leading-tight">
              {product.title}
            </h1>

            <div className="mt-5">
              <Rating rate={product.rating.rate} />
              <p className="text-sm text-gray-500 mt-1">
                {product.rating.count} Reviews
              </p>
            </div>

            <p className="text-4xl font-bold text-green-700 mt-6">
              ${product.price}
            </p>

            <p className="text-gray-600 leading-8 mt-6">
              {product.description}
            </p>

            <button
              className="
              mt-8
              w-fit
              px-8
              py-3
              rounded-xl
              bg-yellow-400
              hover:bg-yellow-500
              transition
              font-semibold
              shadow-md
              "
            >
              Add to Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}