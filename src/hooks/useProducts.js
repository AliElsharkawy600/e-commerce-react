import { useEffect } from 'react';
import { useProductsStore } from '../stores/productsStore.js';

export function useProducts() {
  const products = useProductsStore((state) => state.products);
  const hydrated = useProductsStore((state) => state.hydrated);
  const initialize = useProductsStore((state) => state.initialize);
  const addProduct = useProductsStore((state) => state.addProduct);
  const updateProduct = useProductsStore((state) => state.updateProduct);
  const deleteProduct = useProductsStore((state) => state.deleteProduct);
  const selectProductById = useProductsStore((state) => state.getProductById);

  useEffect(() => {
    initialize();
  }, [initialize]);

  return {
    products,
    hydrated,
    addProduct,
    updateProduct,
    deleteProduct,
    getProductById: selectProductById,
  };
}
