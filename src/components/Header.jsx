import { useState } from "react";
import {
  FaDumbbell,
  FaBars,
  FaTimes,
  FaSearch,
  FaChevronDown,
} from "react-icons/fa";

function Header({
  search,
  setSearch,
  categories,
  category,
  setCategory,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [categoryOpen, setCategoryOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("Home");

  const scrollToProducts = () => {
    if (window.innerWidth >= 1024) {
      setTimeout(() => {
        document.getElementById("products")?.scrollIntoView({
          behavior: "smooth",
        });
      }, 100);
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto h-20 px-6 lg:px-10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FaDumbbell className="text-3xl text-blue-600" />

          <h1 className="text-3xl font-bold tracking-wide text-gray-900">
            Athletica
          </h1>
        </div>

        <div className="hidden lg:flex items-center gap-10">
          <nav className="flex items-center gap-8">
        <a
  href="#Hero"
  onClick={() => {
    setActiveNav("Home");
    setCategory("");
    setSearch("");
    setCategoryOpen(false);
  }}
  className={`px-4 py-2 rounded-full transition ${
    activeNav === "Home"
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
  }`}
>
  Home
</a>

       <a
  href="#products"
  onClick={() => {
    setActiveNav("Products");
    setCategory("");
    setSearch("");
    setCategoryOpen(false);
  }}
  className={`px-4 py-2 rounded-full transition ${
    activeNav === "Products"
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
  }`}
>
  Products
</a>

            <div className="relative">
              <button
                onClick={() => setCategoryOpen(!categoryOpen)}
                className="flex items-center gap-2 font-medium text-gray-700 hover:text-blue-600 transition"
              >
                {category === "" ? "Categories" : category}

                <FaChevronDown
                  className={`text-xs transition-transform duration-300 ${
                    categoryOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {categoryOpen && (
                <div className="absolute left-1/2 top-12 -translate-x-1/2 w-[620px] rounded-2xl border border-gray-200 bg-white p-6 shadow-2xl">
                  <h3 className="mb-5 text-lg font-semibold text-gray-900">
                    Shop by Category
                  </h3>

                  <div className="grid grid-cols-4 gap-3">
                    {categories.map((item) => (
                      <button
                        key={item}
                        onClick={() => {
                          setCategory(item);
                          setCategoryOpen(false);
                          scrollToProducts();
                        }}
                        className={`rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                          category === item
                            ? "border-blue-600 bg-blue-600 text-white"
                            : "border-gray-200 bg-gray-50 text-gray-700 hover:border-blue-500 hover:bg-blue-50"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
<a
  href="#contact"
  onClick={() => {
    setActiveNav("Contact");
    setCategory("");
    setSearch("");
    setCategoryOpen(false);
  }}
  className={`px-4 py-2 rounded-full transition ${
    activeNav === "Contact"
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
  }`}
>
  Contact
</a>
          </nav>

          <div className="relative">
            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                scrollToProducts();
              }}
              placeholder="Search products..."
              className="w-72 rounded-full border border-gray-300 py-2.5 pl-11 pr-4 focus:border-blue-500 focus:outline-none"
            />
          </div>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-gray-700 lg:hidden"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t bg-white lg:hidden">
          <div className="px-6 py-6">
            <div className="relative mb-6">
              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products..."
                className="w-full rounded-full border py-3 pl-11 pr-4"
              />
            </div>

            <nav className="space-y-5">
           <a
  href="#Hero"
  onClick={() => {
    setActiveNav("Home");
    setCategory("");
    setSearch("");
    setMenuOpen(false);
  }}
  className={`block px-4 py-3 rounded-lg transition ${
    activeNav === "Home"
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
  }`}
>
  Home
</a>

<a
  href="#products"
  onClick={() => {
    setActiveNav("Products");
    setCategory("");
    setSearch("");
    setMenuOpen(false);
  }}
  className={`block px-4 py-3 rounded-lg transition ${
    activeNav === "Products"
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
  }`}
>
  Products
</a>

<a
  href="#contact"
  onClick={() => {
    setActiveNav("Contact");
    setCategory("");
    setSearch("");
    setMenuOpen(false);
  }}
  className={`block px-4 py-3 rounded-lg transition ${
    activeNav === "Contact"
      ? "bg-blue-600 text-white"
      : "text-gray-700 hover:bg-blue-100 hover:text-blue-600"
  }`}
>
  Contact
</a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;