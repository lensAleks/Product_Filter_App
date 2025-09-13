import React from "react";


export default function Sort({ onSortChange }) {
  return (
    <div className="sort">
       <label htmlFor="sort-select">Sort By:</label>
       <select id="sort-select" onChange={e => onSortChange(e.target.value)}>
        <option value="">Default</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: High to Low</option>
      </select>
    </div>
  );
}
