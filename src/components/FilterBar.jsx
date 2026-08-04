import { FaFilter, FaSortAmountDown } from "react-icons/fa";

function FilterBar({
  categories,
  category,
  setCategory,
  sort,
  setSort,
  filteredCount,
  totalCount,
}) {
  const scrollToProducts = () => {
    if (window.innerWidth >= 1024) {
      document.getElementById("products")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-6">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-5">

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 flex-1">

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Category
              </label>

              <div className="relative">
                <FaFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" />

                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    scrollToProducts();
                  }}
                  className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">All Products</option>

                  {categories
                    .filter((item) => item !== "All Products")
                    .map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold uppercase tracking-wide text-gray-500 mb-2">
                Sort By Price
              </label>

              <div className="relative">
                <FaSortAmountDown className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-600" />

                <select
                  value={sort}
                  onChange={(e) => {
                    setSort(e.target.value);
                    scrollToProducts();
                  }}
                  className="w-full rounded-xl border border-gray-300 bg-white py-3 pl-11 pr-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Default</option>
                  <option value="low">Price: Low to High</option>
                  <option value="high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
              </div>
            </div>

          </div>

          <div className="flex items-center justify-center lg:justify-end">
            <p className="text-gray-500 text-base md:text-lg">
              Showing{" "}
              <span className="font-bold text-gray-900">
                {filteredCount}
              </span>{" "}
              of{" "}
              <span className="font-bold text-gray-900">
                {totalCount}
              </span>{" "}
              products
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default FilterBar;