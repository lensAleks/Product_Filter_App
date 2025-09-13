import React from "react"
import { useState, useEffect } from "react";
import SelectInput from "../shared/SelectInput";


export default function Filter({ filters, onFilterChange, products = [] }) {
  const categories = [...new Set(products.map(p => p.category))];
  const brands = [...new Set(products.map(p => p.brand))];
  const ratings = [1, 2, 3, 4, 5];

  const [category, setCategory] = useState(filters?.category || "");
  const [brand, setBrand] = useState(filters?.brand || "");
  const [minPrice, setMinPrice] = useState(filters?.minPrice || "");
  const [maxPrice, setMaxPrice] = useState(filters?.maxPrice || "");
  const [rating, setRating] = useState(filters?.rating || "");


  useEffect(() => {
    setCategory(filters?.category || "");
    setBrand(filters?.brand || "");
    setMinPrice(filters?.minPrice || "");
    setMaxPrice(filters?.maxPrice || "");
    setRating(filters?.rating || "");
  }, [filters]);

  useEffect(() => {
    onFilterChange({ category, brand, minPrice, maxPrice, rating });
  }, [category, brand, minPrice, maxPrice, rating, onFilterChange]);

  return (
    <div className="filter">
      <SelectInput
        id="category-select"
        label="Category"
        value={category}
        options={categories}
        onChange={setCategory}
      />
      <SelectInput
        id="brand-select"
        label="Brand"
        value={brand}
        options={brands}
        onChange={setBrand}
      />
      <div className="filter-item">
        <label>Price Range</label>
        <div className="price-range">
          <input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={e => setMinPrice(e.target.value)}
          />
          <input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={e => setMaxPrice(e.target.value)}
          />
        </div>
      </div>
      <SelectInput
        id="rating-select"
        label="Rating"
        value={rating}
        options={ratings}
        onChange={val => setRating(Number(val))}
      />
    </div>
  );
}
