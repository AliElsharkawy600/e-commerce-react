import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { useProducts } from '../hooks/useProducts.js';
import { useAuth } from '../hooks/useAuth.js';
import AdminSidebar from '../components/admin/AdminSidebar.jsx';
import AdminHeader from '../components/admin/AdminHeader.jsx';
import ProductTable from '../components/admin/ProductTable.jsx';
import AddProductForm from '../components/admin/AddProductForm.jsx';
import EditProductForm from '../components/admin/EditProductForm.jsx';
import Modal from '../components/common/Modal.jsx';
import Button from '../components/common/Button.jsx';

function AdminDashboard() {
  const { products, hydrated, addProduct, updateProduct, deleteProduct } = useProducts();
  const { logout } = useAuth();

  const [activeView, setActiveView] = useState('list');
  const [search, setSearch] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteCandidate, setDeleteCandidate] = useState(null);

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return products;
    return products.filter((product) => product.name.toLowerCase().includes(query));
  }, [products, search]);

  const handleAddProduct = async (values) => {
    await addProduct(values);
    setActiveView('list');
  };

  const handleEditProduct = async (values) => {
    await updateProduct(values.id, values);
    setSelectedProduct(null);
  };

  const handleDeleteProduct = async () => {
    if (!deleteCandidate) return;
    await deleteProduct(deleteCandidate.id);
    toast.success(`${deleteCandidate.name} deleted`);
    setDeleteCandidate(null);
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:px-8 lg:py-10">
        <div className="lg:sticky lg:top-8 lg:h-[calc(100vh-4rem)] lg:w-72">
          <AdminSidebar onSelectView={setActiveView} activeView={activeView} onLogout={logout} />
        </div>
        <div className="flex-1 space-y-6">
          <AdminHeader onSearch={setSearch} searchValue={search} />

          {!hydrated ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500 shadow-sm">
              Loading products...
            </div>
          ) : (
            <div className="space-y-6">
              {activeView === 'list' && (
                <div className="space-y-6">
                  <div className="flex justify-end">
                    <Button variant="primary" onClick={() => setActiveView('add')}>
                      Add product
                    </Button>
                  </div>
                  <ProductTable
                    products={filteredProducts}
                    onEdit={(product) => setSelectedProduct(product)}
                    onDelete={(product) => setDeleteCandidate(product)}
                  />
                </div>
              )}

              {activeView === 'add' && (
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-semibold text-slate-900">Add new product</h2>
                      <p className="text-sm text-slate-500">Fill out the details to create a new product listing.</p>
                    </div>
                    <Button variant="ghost" onClick={() => setActiveView('list')}>
                      Cancel
                    </Button>
                  </div>
                  <AddProductForm onAdd={handleAddProduct} onSuccess={() => setActiveView('list')} />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <Modal
        title="Edit product"
        open={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        actions={null}
      >
        {selectedProduct && (
          <EditProductForm product={selectedProduct} onEdit={handleEditProduct} />
        )}
      </Modal>

      <Modal
        title="Delete product"
        open={Boolean(deleteCandidate)}
        onClose={() => setDeleteCandidate(null)}
        actions={
          <Button variant="danger" onClick={handleDeleteProduct}>
            Delete
          </Button>
        }
      >
        <p className="text-sm text-slate-600">
          Are you sure you want to delete <strong>{deleteCandidate?.name}</strong>? This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

export default AdminDashboard;
