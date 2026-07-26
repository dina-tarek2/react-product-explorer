import { PRODUCTS_URL } from "../api/endpoints";

export const getProducts = async () => {
  const response = await fetch(PRODUCTS_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return await response.json();
};

export const getProductById = async (id) => {
  const response = await fetch(
    `https://fakestoreapi.com/products/${id}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch product.");
  }

  return response.json();
};