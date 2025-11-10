import PropTypes from 'prop-types';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { FALLBACK_PRODUCT_IMAGE } from '../../utils/constants.js';

function ProductCard({ product, onAddToCart }) {
  const handleAddToCart = () => {
    if (onAddToCart) {
      onAddToCart(product);
    } else {
      // eslint-disable-next-line no-console
      console.log('Add to cart:', product);
    }
  };

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <Link to={`/product/${product.id}`} className="relative block h-48 overflow-hidden">
        <img
          src={product.imageUrl || FALLBACK_PRODUCT_IMAGE}
          alt={product.name}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          loading="lazy"
          onError={(event) => {
            event.currentTarget.src = FALLBACK_PRODUCT_IMAGE;
          }}
        />
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="space-y-1">
          <Link to={`/product/${product.id}`} className="text-lg font-semibold text-slate-900">
            {product.name}
          </Link>
          <p className="text-sm text-slate-500">
            <span className="block max-h-12 overflow-hidden text-ellipsis">{product.description}</span>
          </p>
        </div>
        <div className="mt-auto flex items-center justify-between">
          <span className="text-lg font-semibold text-primary">
            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(product.price)}
          </span>
          <button
            type="button"
            onClick={handleAddToCart}
            className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary transition hover:bg-primary hover:text-white"
          >
            <ShoppingBag className="h-4 w-4" />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    imageUrl: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
  }).isRequired,
  onAddToCart: PropTypes.func,
};

ProductCard.defaultProps = {
  onAddToCart: (product) => {
    // eslint-disable-next-line no-console
    console.log('Add to cart:', product);
  },
};

export default ProductCard;
