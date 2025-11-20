import { useState, useCallback } from 'react';
import { searchApi, SearchFilters } from '../services/api/search.api';
import { BusinessCard } from '../types';

export const useSearch = () => {
  const [results, setResults] = useState<BusinessCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 20,
    total: 0,
    totalPages: 0,
  });

  const search = useCallback(async (filters: SearchFilters) => {
    setLoading(true);
    setError(null);

    try {
      const response = await searchApi.search(filters);
      setResults(response.data);
      setPagination(response.pagination);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Search failed');
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
    setPagination({
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0,
    });
  }, []);

  return {
    results,
    loading,
    error,
    pagination,
    search,
    clearResults,
  };
};

