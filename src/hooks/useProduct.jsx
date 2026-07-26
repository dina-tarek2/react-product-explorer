import { useCallback, useEffect, useState } from "react";
import { getProductById } from "../services/productService";

export const useProduct = (id) => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadProduct = useCallback(async (productId) => {
    try {
      setError("");
      setLoading(true);

      const data = await getProductById(productId);
      setProduct(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (id) {
      loadProduct(id);
    }
  }, [id, loadProduct]);

  return {
    product,
    loading,
    error,
    refresh: () => loadProduct(id),
  };
};