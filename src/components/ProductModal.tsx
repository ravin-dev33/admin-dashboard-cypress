import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Save, Package } from 'lucide-react';
import type { Product } from '../context/ProductsContext';

interface ProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id' | 'isFavorite'>) => void;
  product?: Product;
  mode: 'add' | 'edit';
}

export const ProductModal = ({ isOpen, onClose, onSave, product, mode }: ProductModalProps) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    rating: '',
    stock: '',
    brand: '',
    category: '',
    thumbnail: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (product && mode === 'edit') {
      setFormData({
        title: product.title,
        description: product.description,
        price: product.price.toString(),
        rating: product.rating.toString(),
        stock: product.stock.toString(),
        brand: product.brand,
        category: product.category,
        thumbnail: product.thumbnail,
      });
    } else {
      setFormData({
        title: '',
        description: '',
        price: '',
        rating: '',
        stock: '',
        brand: '',
        category: '',
        thumbnail: '',
      });
    }
    setErrors({});
  }, [product, mode, isOpen]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.title.trim()) newErrors.title = 'Title is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';
    if (!formData.brand.trim()) newErrors.brand = 'Brand is required';
    if (!formData.category.trim()) newErrors.category = 'Category is required';
    if (!formData.thumbnail.trim()) newErrors.thumbnail = 'Image URL is required';

    const price = parseFloat(formData.price);
    if (!formData.price || isNaN(price) || price <= 0) {
      newErrors.price = 'Valid price is required';
    }

    const rating = parseFloat(formData.rating);
    if (!formData.rating || isNaN(rating) || rating < 0 || rating > 5) {
      newErrors.rating = 'Rating must be between 0 and 5';
    }

    const stock = parseInt(formData.stock);
    if (!formData.stock || isNaN(stock) || stock < 0) {
      newErrors.stock = 'Valid stock quantity is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      onSave({
        title: formData.title,
        description: formData.description,
        price: parseFloat(formData.price),
        rating: parseFloat(formData.rating),
        stock: parseInt(formData.stock),
        brand: formData.brand,
        category: formData.category,
        thumbnail: formData.thumbnail,
      });
      onClose();
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            onClick={onClose}
            data-cy="modal-backdrop"
          />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
              data-cy="product-modal"
            >
              <div className="sticky top-0 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-6 py-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <Package className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    {mode === 'add' ? 'Add New Product' : 'Edit Product'}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                  data-cy="modal-close"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                <div>
                  <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    id="title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border ${
                      errors.title ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                    } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-white`}
                    placeholder="Enter product title"
                    data-cy="product-title-input"
                    aria-invalid={!!errors.title}
                    aria-describedby={errors.title ? 'title-error' : undefined}
                  />
                  {errors.title && (
                    <p id="title-error" className="mt-1 text-sm text-red-500" data-cy="title-error">
                      {errors.title}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Description *
                  </label>
                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={3}
                    className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border ${
                      errors.description ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                    } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-white resize-none`}
                    placeholder="Enter product description"
                    data-cy="product-description-input"
                    aria-invalid={!!errors.description}
                  />
                  {errors.description && (
                    <p className="mt-1 text-sm text-red-500" data-cy="description-error">
                      {errors.description}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="price" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Price ($) *
                    </label>
                    <input
                      type="number"
                      id="price"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      step="0.01"
                      min="0"
                      className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border ${
                        errors.price ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                      } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-white`}
                      placeholder="0.00"
                      data-cy="product-price-input"
                      aria-invalid={!!errors.price}
                    />
                    {errors.price && (
                      <p className="mt-1 text-sm text-red-500" data-cy="price-error">
                        {errors.price}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="stock" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Stock Quantity *
                    </label>
                    <input
                      type="number"
                      id="stock"
                      name="stock"
                      value={formData.stock}
                      onChange={handleChange}
                      min="0"
                      className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border ${
                        errors.stock ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                      } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-white`}
                      placeholder="0"
                      data-cy="product-stock-input"
                      aria-invalid={!!errors.stock}
                    />
                    {errors.stock && (
                      <p className="mt-1 text-sm text-red-500" data-cy="stock-error">
                        {errors.stock}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="brand" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Brand *
                    </label>
                    <input
                      type="text"
                      id="brand"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border ${
                        errors.brand ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                      } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-white`}
                      placeholder="Enter brand name"
                      data-cy="product-brand-input"
                      aria-invalid={!!errors.brand}
                    />
                    {errors.brand && (
                      <p className="mt-1 text-sm text-red-500" data-cy="brand-error">
                        {errors.brand}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="category" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                      Category *
                    </label>
                    <input
                      type="text"
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border ${
                        errors.category ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                      } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-white`}
                      placeholder="Enter category"
                      data-cy="product-category-input"
                      aria-invalid={!!errors.category}
                    />
                    {errors.category && (
                      <p className="mt-1 text-sm text-red-500" data-cy="category-error">
                        {errors.category}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="rating" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Rating (0-5) *
                  </label>
                  <input
                    type="number"
                    id="rating"
                    name="rating"
                    value={formData.rating}
                    onChange={handleChange}
                    step="0.1"
                    min="0"
                    max="5"
                    className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border ${
                      errors.rating ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                    } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-white`}
                    placeholder="0.0"
                    data-cy="product-rating-input"
                    aria-invalid={!!errors.rating}
                  />
                  {errors.rating && (
                    <p className="mt-1 text-sm text-red-500" data-cy="rating-error">
                      {errors.rating}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="thumbnail" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                    Image URL *
                  </label>
                  <input
                    type="url"
                    id="thumbnail"
                    name="thumbnail"
                    value={formData.thumbnail}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border ${
                      errors.thumbnail ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'
                    } rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-slate-800 dark:text-white`}
                    placeholder="https://example.com/image.jpg"
                    data-cy="product-thumbnail-input"
                    aria-invalid={!!errors.thumbnail}
                  />
                  {errors.thumbnail && (
                    <p className="mt-1 text-sm text-red-500" data-cy="thumbnail-error">
                      {errors.thumbnail}
                    </p>
                  )}
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="flex-1 px-6 py-3 bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl font-medium hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors"
                    data-cy="modal-cancel"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-xl font-medium hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
                    data-cy="modal-save"
                  >
                    <Save className="w-4 h-4" />
                    {mode === 'add' ? 'Add Product' : 'Save Changes'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};
