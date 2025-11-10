import { create } from 'zustand';

const STORAGE_KEY = 'shop_products';

const sampleProducts = [
  {
    id: 'c3f1d130-2c8a-4e3a-89d3-96a632c5ce70',
    name: 'Aurora Wireless Headphones',
    price: 129.99,
    imageUrl: 'https://images.unsplash.com/photo-1518444028784-7e09c0d4ccb0?auto=format&fit=crop&w=600&q=80',
    description:
      'Experience immersive sound with noise cancellation and 20-hour battery life.',
  },
  {
    id: '0dfb8cf3-2e1c-47b9-953e-1104a4c8b39c',
    name: 'Nebula Smartwatch',
    price: 199.99,
    imageUrl: 'https://images.unsplash.com/photo-1523475472560-d2df97ec485c?auto=format&fit=crop&w=600&q=80',
    description:
      'Track your activity, monitor health metrics, and stay connected on the go.',
  },
  {
    id: 'c7285877-40ed-4761-8bb7-9a65ba611b6d',
    name: 'Lumen Desk Lamp',
    price: 59.99,
    imageUrl: 'https://images.unsplash.com/photo-1612965110580-6f0b3216c965?auto=format&fit=crop&w=600&q=80',
    description:
      'Minimalist LED lamp with adjustable brightness and wireless charging base.',
  },
  {
    id: '678f0b66-6203-4d3e-bb1d-409be8e209e7',
    name: 'Orbit Bluetooth Speaker',
    price: 89.99,
    imageUrl: 'https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=600&q=80',
    description:
      'Compact speaker with 360° sound, water resistance, and 12-hour playtime.',
  },
  {
    id: '5f66a7bd-981f-4d26-b4fe-8e4d97a1cbbc',
    name: 'Echo Ergonomic Chair',
    price: 249.99,
    imageUrl: 'https://images.unsplash.com/photo-1616628182501-d65272c68b55?auto=format&fit=crop&w=600&q=80',
    description:
      'Adjustable office chair with lumbar support and breathable mesh back.',
  },
  {
    id: '7c18c4da-0608-4c6f-8e6c-6a5dbf3168b3',
    name: 'Pulse Fitness Tracker',
    price: 79.99,
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
    description:
      'Stay on top of your health goals with real-time tracking and guided workouts.',
  },
];

const getStoredProducts = () => {
  if (typeof window === 'undefined') return sampleProducts;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProducts));
      return sampleProducts;
    }
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleProducts));
      return sampleProducts;
    }
    return parsed;
  } catch (error) {
    console.error('Failed to read products from storage', error);
    return sampleProducts;
  }
};

const persistProducts = (products) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
  } catch (error) {
    console.error('Failed to persist products', error);
  }
};

export const useProductsStore = create((set, get) => ({
  products: [],
  hydrated: false,
  initialize: () => {
    if (get().hydrated) return;
    const products = getStoredProducts();
    set({ products, hydrated: true });
  },
  addProduct: (productData) => {
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    const product = { id, ...productData };
    set((state) => {
      const nextProducts = [...state.products, product];
      persistProducts(nextProducts);
      return { products: nextProducts };
    });
    return product;
  },
  updateProduct: (id, updates) => {
    let updatedProduct = null;
    set((state) => {
      const nextProducts = state.products.map((product) => {
        if (product.id === id) {
          updatedProduct = { ...product, ...updates };
          return updatedProduct;
        }
        return product;
      });
      persistProducts(nextProducts);
      return { products: nextProducts };
    });
    return updatedProduct;
  },
  deleteProduct: (id) => {
    let removedProduct = null;
    set((state) => {
      const nextProducts = state.products.filter((product) => {
        if (product.id === id) {
          removedProduct = product;
          return false;
        }
        return true;
      });
      persistProducts(nextProducts);
      return { products: nextProducts };
    });
    return removedProduct;
  },
  getProductById: (id) => get().products.find((product) => product.id === id),
  resetToSample: () => {
    persistProducts(sampleProducts);
    set({ products: sampleProducts.slice(), hydrated: true });
  },
}));
