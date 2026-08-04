import { FaStar } from "react-icons/fa";

function ProductCard({ product, onViewDetails }) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-200">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-60 object-cover"
      />

      <div className="p-5">
        <h2 className="text-xl font-semibold text-gray-900">
          {product.name}
        </h2>

        <p className="text-gray-500 mt-1">
          {product.category}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-blue-600">
            ₹{product.price}
          </span>

          <div className="flex items-center gap-1 text-yellow-500">
            <FaStar />
            <span className="text-gray-700 font-medium">
              {product.rating}
            </span>
          </div>
        </div>

        <button
          onClick={() => onViewDetails(product)}
          className="w-full mt-5 bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition"
        >
          View Details
        </button>
      </div>
    </div>
  );
}

export default ProductCard;