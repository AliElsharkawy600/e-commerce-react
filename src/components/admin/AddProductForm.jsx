import PropTypes from 'prop-types';
import toast from 'react-hot-toast';
import ProductForm from './ProductForm.jsx';

function AddProductForm({ onAdd, onSuccess }) {
  const handleSubmit = async (values) => {
    try {
      await onAdd(values);
      toast.success('Product added successfully');
    } catch (error) {
      console.error(error);
      toast.error('Failed to add product');
    }
  };

  return (
    <ProductForm
      submitLabel="Add product"
      onSubmit={handleSubmit}
      onSuccess={onSuccess}
      resetAfterSubmit
    />
  );
}

AddProductForm.propTypes = {
  onAdd: PropTypes.func.isRequired,
  onSuccess: PropTypes.func,
};

AddProductForm.defaultProps = {
  onSuccess: undefined,
};

export default AddProductForm;
