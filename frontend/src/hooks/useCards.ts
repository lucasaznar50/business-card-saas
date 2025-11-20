import { useState, useEffect, useCallback } from 'react';
import client from '../api/client';
import { BusinessCard, PaginationMeta } from '../types';

interface UseCardsOptions {
  page?: number;
  limit?: number;
  folderId?: string | null;
  autoFetch?: boolean;
}

export const useCards = (options: UseCardsOptions = {}) => {
  const { page = 1, limit = 20, folderId, autoFetch = true } = options;
  const [cards, setCards] = useState<BusinessCard[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pagination, setPagination] = useState<PaginationMeta | null>(null);

  const fetchCards = useCallback(async (pageNum = page) => {
    try {
      setLoading(true);
      setError(null);
      const params: any = { page: pageNum, limit };
      if (folderId !== undefined) {
        params.folderId = folderId;
      }
      const response = await client.get('/cards', { params });
      setCards(response.data.data);
      setPagination(response.data.pagination || null);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch cards');
    } finally {
      setLoading(false);
    }
  }, [page, limit, folderId]);

  useEffect(() => {
    if (autoFetch) {
      fetchCards();
    }
  }, [autoFetch, fetchCards]);

  const refresh = () => fetchCards(page);

  return {
    cards,
    loading,
    error,
    pagination,
    fetchCards,
    refresh,
    setCards,
  };
};

