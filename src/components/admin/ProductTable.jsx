import PropTypes from 'prop-types';
import { Pencil, Trash2 } from 'lucide-react';
import Button from '../common/Button.jsx';

function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <table className="min-w-full divide-y divide-slate-200">
        <thead className="bg-slate-50">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              ID
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Name
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Price
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Image URL
            </th>
            <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
              Description
            </th>
            <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-slate-50">
              <td className="whitespace-nowrap px-4 py-3 text-sm font-mono text-slate-500">
                {product.id}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-sm font-medium text-slate-700">
                {product.name}
              </td>
              <td className="whitespace-nowrap px-4 py-3 text-sm text-slate-500">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(
                  product.price,
                )}
              </td>
              <td className="max-w-[180px] truncate px-4 py-3 text-sm text-slate-500">
                {product.imageUrl}
              </td>
              <td className="px-4 py-3 text-sm text-slate-500">
                <span className="block max-h-12 overflow-hidden text-ellipsis">
                  {product.description}
                </span>
              </td>
              <td className="flex justify-end gap-2 px-4 py-3">
                <Button variant="secondary" onClick={() => onEdit(product)} className="px-3">
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button variant="danger" onClick={() => onDelete(product)} className="px-3">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {products.length === 0 && (
        <div className="p-6 text-center text-sm text-slate-500">
          No products found. Add your first product to get started.
        </div>
      )}
    </div>
  );
}

ProductTable.propTypes = {
  products: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      imageUrl: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
    }),
  ).isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
};

export default ProductTable;
