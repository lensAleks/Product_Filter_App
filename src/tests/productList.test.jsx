import React from "react";
import { render, screen } from "@testing-library/react";
import ProductList from "../components/product/ProductList";
import '@testing-library/jest-dom'


const mockProducts = [
  {
    id: 1,
    name: "Product 1",
    imageUrl: "/img1.jpg",
    category: "Electronics",
    brand: "Brand A",
    price: 10, 
    rating: 4,
  },
  {
    id: 2,
    name: "Product 2",
    imageUrl: "/img2.jpg",
    category: "Clothing",
    brand: "Brand B",
    price: 20,
    rating: 5,
  },
];

describe("ProductList component (dynamic checks)", () => {
  it("renders all product cards", () => {
    render(<ProductList products={mockProducts} />);

    // img role comes from <img alt="...">
    const images = screen.getAllByRole("img");
    expect(images.length).toBe(mockProducts.length);
  });

  it("renders product information dynamically", () => {
    render(<ProductList products={mockProducts} />);

    mockProducts.forEach(product => {
      expect(screen.getByText(product.name)).toBeInTheDocument();
      expect(screen.getByText(new RegExp(product.category, "i"))).toBeInTheDocument();
      expect(screen.getByText(new RegExp(product.brand, "i"))).toBeInTheDocument();
      expect(screen.getByText(`$${product.price.toFixed(2)}`)).toBeInTheDocument();
      expect(screen.getByText(`Rating: ${product.rating} ⭐`)).toBeInTheDocument();
    });
  });
});
