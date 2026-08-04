import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductList from "./components/ProductList";
import products from "./data/products";
import FilterBar from "./components/FilterBar";
import ProductModal from "./components/ProductModal";
import Footer from "./components/Footer";
import { useState, useEffect } from "react";

function App() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(null);

const handleViewDetails = (product) => {
  setSelectedProduct(product);
};


  let filteredProducts = products.filter((product) => {

    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());


    const matchesCategory =
      category === "" ||
      category === "All Products" ||
      product.category === category;


    return matchesSearch && matchesCategory;
  });


  
  if (sort === "low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  }

  if (sort === "high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }
if (sort === "rating") {
  filteredProducts.sort((a, b) => b.rating - a.rating);
}

  const categories = [
    "All Products",
    ...new Set(products.map((product) => product.category)),
  ];

  useEffect(() => {

  console.log("Products updated:", filteredProducts);

}, [search, category, sort]);


const goHome = () => {
  setSearch("");
  setCategory("");
  setSort("");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

  return (
    <div className="bg-white min-h-screen">

      <Header
        search={search}
        setSearch={setSearch}
        categories={categories}
        category={category}
        setCategory={setCategory}
        goHome={goHome}
      />


       <Hero />


      <FilterBar
  categories={categories}
  category={category}
  setCategory={setCategory}
  sort={sort}
  setSort={setSort}
  filteredCount={filteredProducts.length}
  totalCount={products.length}
/>


      <ProductList
        products={filteredProducts}
        onViewDetails={handleViewDetails}
      />

<ProductModal
  product={selectedProduct}
  onClose={()=>setSelectedProduct(null)}
/>

<Footer />

    </div>
  );
}

export default App;