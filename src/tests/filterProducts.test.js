import React from "react";
const products = require("../data/products");
const filterProducts = require("../components/filter/filterProducts");


describe("filterProducts function (refactored)", () => {

  it("filters by category dynamically", () => {
    const categoryToTest = products[0].category;
    const filtered = filterProducts(products, { category: categoryToTest }, "");
    filtered.forEach(p => expect(p.category).toBe(categoryToTest));
  });

  it("filters by brand dynamically", () => {
    const brandToTest = products[2].brand;
    const filtered = filterProducts(products, { brand: brandToTest }, "");
    filtered.forEach(p => expect(p.brand).toBe(brandToTest));
  });

  it("filters by price range dynamically", () => {
    const prices = products.map(p => p.price);
    const minPrice = Math.min(...prices) + 1; 
    const maxPrice = Math.max(...prices) - 1;

    const filtered = filterProducts(products, { minPrice, maxPrice }, "");
    filtered.forEach(p => {
      expect(typeof p.price).toBe("number");
      expect(p.price).toBeGreaterThanOrEqual(minPrice);
      expect(p.price).toBeLessThanOrEqual(maxPrice);
    });
  });

  it("filters by rating dynamically", () => {
    const ratings = products.map(p => p.rating);
    const minRating = (Math.min(...ratings) + Math.max(...ratings)) / 2;

    const filtered = filterProducts(products, { rating: minRating }, "");
    filtered.forEach(p => {
      expect(typeof p.rating).toBe("number");
      expect(p.rating).toBeGreaterThanOrEqual(minRating);
    });
  });

  it("returns empty array when no products match dynamically", () => {
    const filtered = filterProducts(products, { category: "NonExistentCategory" }, "");
    expect(filtered).toEqual([]);
  });

  it("sorts by price ascending dynamically", () => {
    const sorted = filterProducts(products, {}, "price-asc");
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].price).toBeGreaterThanOrEqual(sorted[i - 1].price);
    }
  });

  it("sorts by price descending dynamically", () => {
    const sorted = filterProducts(products, {}, "price-desc");
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].price).toBeLessThanOrEqual(sorted[i - 1].price);
    }
  });

  it("sorts by rating descending dynamically", () => {
    const sorted = filterProducts(products, {}, "rating-desc");
    for (let i = 1; i < sorted.length; i++) {
      expect(sorted[i].rating).toBeLessThanOrEqual(sorted[i - 1].rating);
    }
  });

});
