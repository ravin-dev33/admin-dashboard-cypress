import { createDataContext, createDataProvider, BaseEntity } from '../utils/dataUtils';

export interface Product extends BaseEntity {
  title: string;
  description: string;
  price: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  isFavorite?: boolean;
}

const useProductsContext = createDataContext<Product>(
  'products',
  'https://dummyjson.com/products?limit=30',
  (data) => data.products.map((p: Product) => ({ ...p, isFavorite: false })),
  { isFavorite: false }
);

const { Provider: ProductsProvider, useData: useProducts } = createDataProvider(
  useProductsContext,
  'useProducts'
);

const useProductsWithFavorites = () => {
  const context = useProducts();

  const toggleFavorite = (id: number) => {
    const product = context.data.find((p: Product) => p.id === id);
    if (product) {
      context.updateItem(id, { isFavorite: !product.isFavorite });
    }
  };

  return {
    products: context.data,
    loading: context.loading,
    addProduct: context.addItem,
    updateProduct: context.updateItem,
    deleteProduct: context.deleteItem,
    undoDelete: context.undoDelete,
    canUndo: context.canUndo,
    toggleFavorite,
  };
};

export { ProductsProvider, useProductsWithFavorites as useProducts };
