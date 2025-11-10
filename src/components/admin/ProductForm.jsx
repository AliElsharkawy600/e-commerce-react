import PropTypes from 'prop-types';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Button from '../common/Button.jsx';
import Input from '../common/Input.jsx';
import Textarea from '../common/Textarea.jsx';
import { productFormSchema } from '../../utils/productSchemas.js';

function ProductForm({ defaultValues, onSubmit, submitLabel, onSuccess, resetAfterSubmit }) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(productFormSchema),
    defaultValues,
  });

  useEffect(() => {
    reset(defaultValues);
  }, [defaultValues, reset]);

  const handleFormSubmit = handleSubmit(async (values) => {
    const normalizedValues = {
      ...values,
      price: typeof values.price === 'number' ? values.price : Number.parseFloat(values.price),
    };
    await onSubmit(normalizedValues);
    if (resetAfterSubmit) {
      reset(defaultValues);
    }
    onSuccess?.();
  });

  return (
    <form onSubmit={handleFormSubmit} className="space-y-4">
      <Input
        label="Product Name"
        id="name"
        placeholder="Enter product name"
        {...register('name')}
        error={errors.name?.message}
      />
      <Input
        label="Price"
        id="price"
        type="number"
        step="0.01"
        placeholder="Enter price"
        {...register('price')}
        error={errors.price?.message}
      />
      <Input
        label="Image URL"
        id="imageUrl"
        placeholder="https://..."
        {...register('imageUrl')}
        error={errors.imageUrl?.message}
      />
      <Textarea
        label="Description"
        id="description"
        rows={5}
        placeholder="Describe the product"
        {...register('description')}
        error={errors.description?.message}
      />
      <div className="flex justify-end gap-3 pt-2">
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  );
}

ProductForm.propTypes = {
  defaultValues: PropTypes.shape({
    name: PropTypes.string,
    price: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
    imageUrl: PropTypes.string,
    description: PropTypes.string,
  }),
  onSubmit: PropTypes.func.isRequired,
  submitLabel: PropTypes.string,
  onSuccess: PropTypes.func,
  resetAfterSubmit: PropTypes.bool,
};

ProductForm.defaultProps = {
  defaultValues: {
    name: '',
    price: '',
    imageUrl: '',
    description: '',
  },
  submitLabel: 'Save product',
  onSuccess: undefined,
  resetAfterSubmit: false,
};

export default ProductForm;
