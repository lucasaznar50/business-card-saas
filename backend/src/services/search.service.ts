import prisma from '../config/database';
import { cardsService } from './cards.service';

export interface SearchFilters {
  q?: string;
  startDate?: string;
  endDate?: string;
  tags?: string[];
  latitude?: number;
  longitude?: number;
  radius?: number; // in km
  page?: number;
  limit?: number;
}

export class SearchService {
  /**
   * Search business cards with various filters
   */
  async searchCards(userId: string, filters: SearchFilters) {
    // For now, delegate to cardsService.searchCards
    // This allows us to have a dedicated search service that can be enhanced later
    // with more advanced search features (full-text search, fuzzy matching, etc.)
    return cardsService.searchCards(userId, filters);
  }
}

export const searchService = new SearchService();

