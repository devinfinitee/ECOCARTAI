import { useQuery } from '@tanstack/react-query';
import { fakeStoreApi, Product } from '@/services/fakeStoreApi';

// Get all products
export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => fakeStoreApi.getAllProducts(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

// Get single product
export const useProduct = (id: number) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: () => fakeStoreApi.getProduct(id),
    staleTime: 5 * 60 * 1000,
  });
};

// Get all categories
export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: () => fakeStoreApi.getCategories(),
    staleTime: 10 * 60 * 1000, // 10 minutes
  });
};

// Get products by category
export const useProductsByCategory = (category: string) => {
  return useQuery({
    queryKey: ['products', 'category', category],
    queryFn: () => fakeStoreApi.getProductsByCategory(category),
    staleTime: 5 * 60 * 1000,
    enabled: !!category, // Only run if category is provided
  });
};

// Get limited products (for featured/trending sections)
export const useFeaturedProducts = (limit: number = 8) => {
  return useQuery({
    queryKey: ['products', 'featured', limit],
    queryFn: () => fakeStoreApi.getLimitedProducts(limit),
    staleTime: 5 * 60 * 1000,
  });
};

// Get sorted products
export const useSortedProducts = (sort: 'asc' | 'desc' = 'asc') => {
  return useQuery({
    queryKey: ['products', 'sorted', sort],
    queryFn: () => fakeStoreApi.getSortedProducts(sort),
    staleTime: 5 * 60 * 1000,
  });
};
