function filterProducts(products = [], filters = {}, sort = "") {
  return products
    .filter(p => {
      const price = Number(p.price);   // ensure numeric price
      const rating = Number(p.rating); // ensure numeric rating

      if (filters.category && p.category !== filters.category) return false;
      if (filters.brand && p.brand !== filters.brand) return false;
      if (filters.rating && rating < Number(filters.rating)) return false;
      if (filters.minPrice && price < Number(filters.minPrice)) return false;
      if (filters.maxPrice && price > Number(filters.maxPrice)) return false;
      return true;
    })
    .sort((a, b) => {
      if (!sort) return 0;

      const priceA = Number(a.price);
      const priceB = Number(b.price);
      const ratingA = Number(a.rating);
      const ratingB = Number(b.rating);

      if (sort === "price-asc") return priceA - priceB;
      if (sort === "price-desc") return priceB - priceA;
      if (sort === "rating-desc") return ratingB - ratingA;
      if (sort === "rating-asc") return ratingA - ratingB;
      return 0;
    });
}

module.exports = filterProducts;
