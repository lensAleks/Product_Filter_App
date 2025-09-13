import React, { useState, useEffect, useRef } from "react";
import { products as productData } from "./data/products";
import Filters from "./components/filter/Filters";
import ProductList from "./components/product/ProductList";
import Sort from "./components/sort/Sort";
import useDebounce from "./hooks/useDebounce";
import ClipLoader from "react-spinners/ClipLoader";
import filterProducts from "./components/filter/filterProducts";
import "./App.css";

export default function App({ initialProducts }) {
  // Use initialProducts if provided, fallback to productData
  const productsToUse = initialProducts || productData;

  const [filters, setFilters] = useState({});
  const [filteredProducts, setFilteredProducts] = useState(productsToUse);
  const debouncedFilters = useDebounce(filters, 300);
  const [sort, setSort] = useState("");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const isFirstLoad = useRef(true);

  // Load saved filters and sort from localStorage
  useEffect(() => {
    const savedFilters = JSON.parse(localStorage.getItem("filters")) || {};
    const savedSort = localStorage.getItem("sort") || "";
    setFilters(savedFilters);
    setSort(savedSort);
  }, []);

  // Save filters and sort to localStorage on change
  useEffect(() => {
    if (isFirstLoad.current) {
      isFirstLoad.current = false;
      return;
    }
    localStorage.setItem("filters", JSON.stringify(filters));
    localStorage.setItem("sort", sort);
  }, [filters, sort]);

  // Update filteredProducts whenever filters or sort change
  useEffect(() => {
    setLoading(true);

    const timeout = setTimeout(() => {
      const filtered = filterProducts(productsToUse, debouncedFilters, sort);
      setFilteredProducts(filtered);
      setLoading(false);
    }, 400);

    return () => clearTimeout(timeout);
  }, [debouncedFilters, sort, productsToUse]);

  return (
    <div className="app-container">
      <button className="filter-toggle" onClick={() => setIsSidebarOpen(true)}>
        ☰ Filters
      </button>

      <aside className={`sidebar ${isSidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setIsSidebarOpen(false)}>
          ✖
        </button>
        <Filters products={productsToUse} onFilterChange={setFilters} filters={filters} />
        <Sort onSortChange={setSort} />
      </aside>

      <main className="product-section">
        {loading ? (
          <div className="spinner-container">
            <ClipLoader color="#007bff" size={50} />
          </div>
        ) : !filteredProducts || filteredProducts.length === 0 ? (
          <p className="no-products">No products found</p>
        ) : (
          <ProductList products={filteredProducts} />
        )}
      </main>
    </div>
  );
}
