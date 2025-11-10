import { useMemo } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, Store } from 'lucide-react';
import ProductDetail from '../components/public/ProductDetail.jsx';
import LoadingSpinner from '../components/common/LoadingSpinner.jsx';
import { useProducts } from '../hooks/useProducts.js';

function ProductDetailPage() {
  const { id } = useParams();
  const { products, hydrated, getProductById } = useProducts();

  const product = useMemo(() => {
    if (!hydrated || !id) return null;
    return getProductById(id);
  }, [hydrated, id, getProductById, products]);

  if (!id) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-primary">
            <Store className="h-6 w-6" />
            Shop
          </Link>
          <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 sm:flex">
            <Link to="/" className="hover:text-primary">
              Home
            </Link>
            <Link to="/login" className="hover:text-primary">
              Admin Login
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-primary hover:text-blue-600"
        >
          <ArrowLeft className="h-4 w-4" /> Back to products
        </Link>

        {!hydrated ? (
          <LoadingSpinner />
        ) : !product ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h2 className="text-lg font-semibold text-slate-700">Product not found</h2>
            <p className="mt-2 text-sm text-slate-500">
              The item you are looking for may have been removed. Browse the catalog to discover similar
              products.
            </p>
          </div>
        ) : (
          <ProductDetail product={product} />
        )}
      </main>
    </div>
  );
}

export default ProductDetailPage;
