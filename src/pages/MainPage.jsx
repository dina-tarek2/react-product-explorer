import React, { useState } from "react";
import Search from "../components/Search";
import Filter from "../components/Filter";
import ProductsListPage from "./ProductsListPage";
import { useProducts } from "../hooks/useProducts";

export default function MainPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const { products, loading, error } = useProducts();

  const categories = [
    "all",
    ...new Set(products.map((product) => product.category)),
  ];

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  //   const filteredProducts = products.filter((product) =>
  //     product.title.toLowerCase().includes(search.toLowerCase()),
  //   );
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(search.trim().toLowerCase());

    const matchesCategory = category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="bg-yellow-200 p-5 flex flex-col gap-3 min-h-screen">
      <div className="flex gap-4 justify-between">
        <Search search={search} setSearch={setSearch} />
        <Filter
          category={category}
          setCategory={setCategory}
          categories={categories}
        />
      </div>

      {filteredProducts.length > 0 ? (
        <ProductsListPage products={filteredProducts} />
      ) : (
        <p className="text-center pt-60 text-gray-600">
          No products found matching your criteria.
        </p>
      )}
    </div>
  );
}
