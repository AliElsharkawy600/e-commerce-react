import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import ProductCard from '../components/public/ProductCard.jsx';
import SearchBar from '../components/common/SearchBar.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import { useProducts } from '../hooks/useProducts.js';

function Home() {
  const { products, hydrated } = useProducts();
  const [query, setQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return products;
    return products.filter((product) => product.name.toLowerCase().includes(trimmed));
  }, [products, query]);

  return (
    <div className="space-y-12">
      <section className="flex flex-col gap-6">
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Discover our curated products</h1>
            <p className="mt-1 text-sm text-slate-500">
              Browse modern essentials crafted to elevate your everyday life.
            </p>
          </div>
          <div className="w-full max-w-md">
            <SearchBar value={query} onChange={setQuery} placeholder="Search products..." />
          </div>
        </div>

        {!hydrated ? (
          <LoadingSpinner />
        ) : filteredProducts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={() => toast.success(`${product.name} added to cart (demo)`)}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h2 className="text-lg font-semibold text-slate-700">No products found</h2>
            <p className="mt-2 text-sm text-slate-500">
              Try adjusting your search or clearing the filter to see more items.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}

export default Home;
