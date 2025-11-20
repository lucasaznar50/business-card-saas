import client from './client';
import { BusinessCard } from '../../types';

export interface SearchFilters {
  q?: string;
  startDate?: string;
  endDate?: string;
  tags?: string;
  latitude?: number;
  longitude?: number;
  radius?: number;
  page?: number;
  limit?: number;
}

export interface SearchResponse {
  success: boolean;
  data: BusinessCard[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export const searchApi = {
  /**
   * Search business cards with filters
   */
  search: async (filters: SearchFilters): Promise<SearchResponse> => {
    const response = await client.get<SearchResponse>('/search', { params: filters });
    return response.data;
  },
};

