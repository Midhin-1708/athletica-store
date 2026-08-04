import ProductCard from "./ProductCard";
import { FaSearch, FaBoxOpen } from "react-icons/fa";

function ProductList({ products, onViewDetails, clearFilters }) {
  return (
    <section
      id="products"
      className="max-w-7xl mx-auto px-6 lg:px-10 py-16"
    >

      <h2 className="text-3xl font-bold text-gray-900 mb-8">
        Our Products
      </h2>


      {products.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

          {products.map((product) => (

            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={onViewDetails}
            />

          ))}

        </div>


      ) : (

        <div className="flex flex-col items-center justify-center text-center py-20">


          <div className="mb-5 text-blue-600">
            <FaBoxOpen size={70} />
          </div>


          <h2 className="text-3xl font-bold text-gray-800">
            No Products Found
          </h2>


          <p className="text-gray-500 mt-3 max-w-md">
            We couldn't find any products matching your search or selected
            category. Try searching with another product name or choose a
            different category.
          </p>


          <button
            onClick={clearFilters}
            className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition flex items-center gap-2"
          >

            <FaSearch />

            View All Products

          </button>


        </div>

      )}

    </section>
  );
}

export default ProductList;