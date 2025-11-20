import prisma from '../config/database';
import { NotFoundError, UnauthorizedError } from '../utils/errors';
import { storageService } from './storage.service';
import { ocrService } from './ocr.service';
import { emailService } from './email.service';

export interface CreateCardData {
  contactName?: string;
  company?: string;
  jobTitle?: string;
  email?: string;
  phone?: string;
  website?: string;
  note?: string;
  tags?: string[];
  folderId?: string | null;
  latitude?: number | null;
  longitude?: number | null;
}

export interface UpdateCardData extends Partial<CreateCardData> {}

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

export class CardsService {
  // Ensure prototype user exists
  private async ensurePrototypeUser() {
    const PROTOTYPE_USER_ID = 'prototype-user-id';
    const existingUser = await prisma.user.findUnique({
      where: { id: PROTOTYPE_USER_ID },
    });
    
    if (!existingUser) {
      await prisma.user.create({
        data: {
          id: PROTOTYPE_USER_ID,
          name: 'Prototype User',
          email: 'prototype@example.com',
          passwordHash: 'prototype', // Not used in prototype mode
        },
      });
    }
    
    return PROTOTYPE_USER_ID;
  }

  async createCard(userId: string, data: CreateCardData, imageFile?: Express.Multer.File) {
    // Ensure user exists for prototype
    await this.ensurePrototypeUser();
    
    let imageUrl = '';

    if (imageFile) {
      imageUrl = await storageService.saveFile(imageFile);
      
      // Extract information from image using OCR
      try {
        const ocrData = await ocrService.processBusinessCard(imageUrl);
        
        // Auto-populate fields if not provided and OCR found them
        if (!data.email && ocrData.email) {
          data.email = ocrData.email;
        }
        if (!data.phone && ocrData.phone) {
          data.phone = ocrData.phone;
        }
        if (!data.website && ocrData.website) {
          data.website = ocrData.website;
        }
        if (!data.contactName && ocrData.contactName) {
          data.contactName = ocrData.contactName;
        }
        if (!data.company && ocrData.company) {
          data.company = ocrData.company;
        }
        
        // Store extracted text in notes if no note provided
        if (!data.note && ocrData.extractedText) {
          data.note = `Extracted text:\n${ocrData.extractedText}`;
        }
      } catch (error) {
        // Log error but don't fail card creation if OCR fails
        console.error('OCR processing failed:', error);
      }
    }

    const tagsJson = data.tags ? JSON.stringify(data.tags) : '[]';

    const card = await prisma.businessCard.create({
      data: {
        userId,
        folderId: data.folderId || null,
        imageUrl,
        contactName: data.contactName,
        company: data.company,
        jobTitle: data.jobTitle,
        email: data.email,
        phone: data.phone,
        website: data.website,
        note: data.note,
        tags: tagsJson,
        latitude: data.latitude,
        longitude: data.longitude,
      },
    });

    // Send introduction email if recipient email exists
    let emailStatus: { sent: boolean; error?: string } = { sent: false };
    
    if (data.email) {
      try {
        // Get user information for email
        const user = await prisma.user.findUnique({
          where: { id: userId },
        });

        if (user && emailService.isConfigured()) {
          const emailResult = await emailService.sendIntroductionEmail(
            data.email,
            user.name,
            user.email
          );

          emailStatus = {
            sent: emailResult.success,
            error: emailResult.error,
          };

          // Log email attempt
          await prisma.emailLog.create({
            data: {
              cardId: card.id,
              senderUserId: userId,
              recipientEmail: data.email,
              status: emailResult.success ? 'sent' : 'failed',
              errorMessage: emailResult.error || null,
            },
          });
        } else if (user) {
          // Log failed attempt if email service not configured
          emailStatus = {
            sent: false,
            error: 'Email service not configured',
          };
          
          await prisma.emailLog.create({
            data: {
              cardId: card.id,
              senderUserId: userId,
              recipientEmail: data.email,
              status: 'failed',
              errorMessage: 'Email service not configured',
            },
          });
        }
      } catch (error) {
        // Log error but don't fail card creation
        console.error('Email sending/logging failed:', error);
        emailStatus = {
          sent: false,
          error: error instanceof Error ? error.message : 'Unknown error',
        };
        
        try {
          await prisma.emailLog.create({
            data: {
              cardId: card.id,
              senderUserId: userId,
              recipientEmail: data.email,
              status: 'failed',
              errorMessage: error instanceof Error ? error.message : 'Unknown error',
            },
          });
        } catch (logError) {
          console.error('Failed to log email error:', logError);
        }
      }
    }

    return {
      card: this.formatCard(card),
      emailStatus,
    };
  }

  async getCards(userId: string, page = 1, limit = 20, folderId?: string) {
    // Ensure user exists for prototype
    await this.ensurePrototypeUser();
    
    const skip = (page - 1) * limit;

    const where: any = { userId };
    if (folderId) {
      where.folderId = folderId;
    } else if (folderId === null) {
      // Explicitly filter for cards without folder
      where.folderId = null;
    }

    const [cards, total] = await Promise.all([
      prisma.businessCard.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
        include: {
          folder: {
            select: {
              id: true,
              name: true,
              color: true,
            },
          },
        },
      }),
      prisma.businessCard.count({ where }),
    ]);

    return {
      cards: cards.map(this.formatCard),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getCardById(cardId: string, userId: string) {
    const card = await prisma.businessCard.findUnique({
      where: { id: cardId },
      include: {
        folder: {
          select: {
            id: true,
            name: true,
            color: true,
          },
        },
      },
    });

    if (!card) {
      throw new NotFoundError('Card not found');
    }

    if (card.userId !== userId) {
      throw new UnauthorizedError('Not authorized to access this card');
    }

    return this.formatCard(card);
  }

  async updateCard(cardId: string, userId: string, data: UpdateCardData) {
    // Verify ownership
    await this.getCardById(cardId, userId);

    const tagsJson = data.tags ? JSON.stringify(data.tags) : undefined;

    const card = await prisma.businessCard.update({
      where: { id: cardId },
      data: {
        ...data,
        tags: tagsJson,
      },
    });

    return this.formatCard(card);
  }

  async deleteCard(cardId: string, userId: string) {
    const card = await this.getCardById(cardId, userId);

    // Delete image file
    if (card.imageUrl) {
      await storageService.deleteFile(card.imageUrl);
    }

    await prisma.businessCard.delete({
      where: { id: cardId },
    });

    return { success: true };
  }

  async searchCards(userId: string, filters: SearchFilters) {
    const {
      q,
      startDate,
      endDate,
      tags,
      latitude,
      longitude,
      radius,
      page = 1,
      limit = 20,
    } = filters;

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = { userId };

    // Date range filter
    if (startDate || endDate) {
      where.createdAt = {};
      if (startDate) where.createdAt.gte = new Date(startDate);
      if (endDate) where.createdAt.lte = new Date(endDate);
    }

    // Text search (SQLite LIKE - Prisma uses contains which maps to LIKE)
    if (q) {
      const searchTerm = q;
      where.OR = [
        { contactName: { contains: searchTerm } },
        { company: { contains: searchTerm } },
        { jobTitle: { contains: searchTerm } },
        { email: { contains: searchTerm } },
        { phone: { contains: searchTerm } },
        { note: { contains: searchTerm } },
      ];
    }

    // Tags filter
    if (tags && tags.length > 0) {
      // For SQLite, we'll search in the JSON string
      // This is a simple approach - for production with Postgres, use array operators
      const tagsFilter = tags.map(tag => `%"${tag}"%`).join('|');
      where.tags = { contains: tagsFilter };
    }

    // Location filter (simple radius search)
    if (latitude !== undefined && longitude !== undefined && radius) {
      // For SQLite, we'll filter cards that have location data
      // Full radius calculation would require PostGIS or manual calculation
      where.latitude = { not: null };
      where.longitude = { not: null };
      // Note: Actual radius filtering would need to be done in application code
      // or use PostGIS for production
    }

    const [cards, total] = await Promise.all([
      prisma.businessCard.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit,
      }),
      prisma.businessCard.count({ where }),
    ]);

    // Filter by radius if provided (basic implementation)
    let filteredCards = cards;
    if (latitude !== undefined && longitude !== undefined && radius) {
      filteredCards = cards.filter(card => {
        if (!card.latitude || !card.longitude) return false;
        const distance = this.calculateDistance(
          latitude,
          longitude,
          card.latitude,
          card.longitude
        );
        return distance <= radius;
      });
    }

    return {
      cards: filteredCards.map(this.formatCard),
      pagination: {
        page,
        limit,
        total: filteredCards.length,
        totalPages: Math.ceil(filteredCards.length / limit),
      },
    };
  }

  private formatCard(card: any) {
    let tags: string[] = [];
    try {
      tags = JSON.parse(card.tags || '[]');
    } catch {
      tags = [];
    }

    return {
      id: card.id,
      userId: card.userId,
      folderId: card.folderId,
      folder: card.folder ? {
        id: card.folder.id,
        name: card.folder.name,
        color: card.folder.color,
      } : null,
      imageUrl: card.imageUrl,
      contactName: card.contactName,
      company: card.company,
      jobTitle: card.jobTitle,
      email: card.email,
      phone: card.phone,
      website: card.website,
      note: card.note,
      tags,
      latitude: card.latitude,
      longitude: card.longitude,
      createdAt: card.createdAt.toISOString(),
      updatedAt: card.updatedAt.toISOString(),
    };
  }

  // Haversine formula for distance calculation
  private calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number
  ): number {
    const R = 6371; // Earth's radius in km
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(this.toRad(lat1)) *
        Math.cos(this.toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(degrees: number): number {
    return (degrees * Math.PI) / 180;
  }
}

export const cardsService = new CardsService();

