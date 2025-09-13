import React from "react";

export default function ProductList({ products = [] }) {

  return (
    <div className="product-list">
      {products.map((p) => (
        <div key={p.id} className="product-card">
          <img src={p.imageUrl} alt={p.name} className="product-img" />
          <div className="product-info">
            <h3 className="product-name">{p.name}</h3>
            <p className="product-category">{p.category}</p>
            <p className="product-brand">Brand: {p.brand}</p>
            <p className="product-price">${Number(p.price).toFixed(2)}</p>
            <p className="product-rating">Rating: {p.rating} ⭐</p>
          </div>
        </div>
      ))}
    </div>
  );
}
