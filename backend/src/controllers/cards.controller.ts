import { Request, Response, NextFunction } from 'express';
import { cardsService } from '../services/cards.service';
import { createCardSchema, updateCardSchema, searchCardsSchema } from '../utils/validation';

// Prototype mode: Use default userId
const DEFAULT_USER_ID = 'prototype-user-id';

export const createCard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;

    // Parse form data
    const cardData: any = {};
    if (req.body.contactName) cardData.contactName = req.body.contactName;
    if (req.body.company) cardData.company = req.body.company;
    if (req.body.jobTitle) cardData.jobTitle = req.body.jobTitle;
    if (req.body.email) cardData.email = req.body.email;
    if (req.body.phone) cardData.phone = req.body.phone;
    if (req.body.website) cardData.website = req.body.website;
    if (req.body.note) cardData.note = req.body.note;
    if (req.body.tags) {
      try {
        cardData.tags = JSON.parse(req.body.tags);
      } catch {
        cardData.tags = req.body.tags.split(',').map((t: string) => t.trim());
      }
    }
    if (req.body.latitude) cardData.latitude = parseFloat(req.body.latitude);
    if (req.body.longitude) cardData.longitude = parseFloat(req.body.longitude);
    if (req.body.folderId) cardData.folderId = req.body.folderId;
    if (req.body.folderId === null || req.body.folderId === '') cardData.folderId = null;

    const validated = createCardSchema.parse(cardData);
    const result = await cardsService.createCard(userId, validated, req.file);

    res.status(201).json({
      success: true,
      data: result.card,
      emailStatus: result.emailStatus, // Include email sending status
    });
  } catch (error) {
    next(error);
  }
};

export const getCards = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;

    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const folderId = req.query.folderId as string | undefined;

    const result = await cardsService.getCards(userId, page, limit, folderId);

    res.json({
      success: true,
      data: result.cards,
      pagination: result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

export const getCardById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;
    const cardId = req.params.id;

    const card = await cardsService.getCardById(cardId, userId);

    res.json({
      success: true,
      data: card,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;
    const cardId = req.params.id;

    const validated = updateCardSchema.parse(req.body);
    const card = await cardsService.updateCard(cardId, userId, validated);

    res.json({
      success: true,
      data: card,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCard = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;
    const cardId = req.params.id;

    await cardsService.deleteCard(cardId, userId);

    res.json({
      success: true,
      message: 'Card deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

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
    
    const result = await cardsService.searchCards(userId, searchFilters);

    res.json({
      success: true,
      data: result.cards,
      pagination: result.pagination,
    });
  } catch (error) {
    next(error);
  }
};

