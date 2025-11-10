import PropTypes from 'prop-types';
import { FALLBACK_PRODUCT_IMAGE } from '../../utils/constants.js';

function ProductDetail({ product }) {
  return (
    <div className="grid gap-8 md:grid-cols-[1.2fr,0.8fr]">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <img
          src={product.imageUrl || FALLBACK_PRODUCT_IMAGE}
          alt={product.name}
          className="h-full w-full object-cover"
          onError={(event) => {
            event.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
          }}
        />
      </div>
      <div className="flex flex-col gap-6">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold text-slate-900">{product.name}</h1>
          <p className="text-lg text-slate-500">{product.description}</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-2xl font-semibold text-primary">
              {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)}
            </span>
            <button
              type="button"
              className="rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
              onClick={() => console.log('Add to cart:', product)}
            >
              Add to cart
            </button>
          </div>
        </div>
        <div>
          <h2 className="mb-2 text-lg font-semibold text-slate-900">Highlights</h2>
          <ul className="space-y-2 text-sm text-slate-600">
            <li>Premium quality materials</li>
            <li>Fast & secure shipping nationwide</li>
            <li>30-day easy returns</li>
            <li>24/7 customer support</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

ProductDetail.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    imageUrl: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
};

export default ProductDetail;
