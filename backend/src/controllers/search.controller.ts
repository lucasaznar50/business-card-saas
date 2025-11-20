import { Request, Response, NextFunction } from 'express';
import { searchService } from '../services/search.service';
import { searchCardsSchema } from '../utils/validation';

// Prototype mode: Use default userId
const DEFAULT_USER_ID = 'prototype-user-id';

/**
 * Search business cards with filters
 */
export const searchCards = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;

    const filters: any = { ...req.query };
    
    // Parse numbers
    if (filters.latitude) filters.latitude = parseFloat(filters.latitude as string);
    if (filters.longitude) filters.longitude = parseFloat(filters.longitude as string);
    if (filters.radius) filters.radius = parseFloat(filters.radius as string);
    if (filters.page) filters.page = parseInt(filters.page as string);
    if (filters.limit) filters.limit = parseInt(filters.limit as string);

    const validated = searchCardsSchema.parse(filters);
    
    // Convert tags string to array for service
    const searchFilters: any = { ...validated };
    if (validated.tags) {
      searchFilters.tags = typeof validated.tags === 'string' 
        ? validated.tags.split(',').map((t: string) => t.trim())
        : Array.isArray(validated.tags) ? validated.tags : [validated.tags];
    }
    
    const result = await searchService.searchCards(userId, searchFilters);

    res.json({
      success: true,
      data: result.cards,
      pagination: result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

