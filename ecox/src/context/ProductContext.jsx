import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import { seedProducts } from '../data/mockData';

const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(seedProducts);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    category: 'All',
    condition: 'All',
    minScore: 0,
    minPrice: 0,
    maxPrice: 2000,
    sort: 'default'
  });

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.getProducts(filters);
      if (res.success) {
        setProducts(res.data);
      }
    } catch (err) {
      console.error('Failed to fetch products', err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const updateFilter = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      category: 'All',
      condition: 'All',
      minScore: 0,
      minPrice: 0,
      maxPrice: 2000,
      sort: 'default'
    });
  };

  return (
    <ProductContext.Provider value={{
      products,
      loading,
      filters,
      updateFilter,
      resetFilters,
      refreshProducts: fetchProducts
    }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);
