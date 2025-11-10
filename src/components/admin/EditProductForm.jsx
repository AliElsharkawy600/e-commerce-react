import PropTypes from 'prop-types';
import toast from 'react-hot-toast';
import ProductForm from './ProductForm.jsx';

function EditProductForm({ product, onEdit }) {
  const handleSubmit = async (values) => {
    try {
      await onEdit({ ...product, ...values, id: product.id });
      toast.success('Product updated successfully');
    } catch (error) {
      console.error(error);
      toast.error('Failed to update product');
    }
  };

  return <ProductForm defaultValues={product} submitLabel="Update product" onSubmit={handleSubmit} />;
}

EditProductForm.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.string.isRequired,
    name: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    imageUrl: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  onEdit: PropTypes.func.isRequired,
};

export default EditProductForm;
