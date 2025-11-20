import prisma from '../config/database';
import { NotFoundError, UnauthorizedError } from '../utils/errors';

export interface CreateFolderData {
  name: string;
  description?: string;
  color?: string;
}

export interface UpdateFolderData {
  name?: string;
  description?: string | null;
  color?: string | null;
}

export class FoldersService {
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
          passwordHash: 'prototype',
        },
      });
    }
    
    return PROTOTYPE_USER_ID;
  }

  async createFolder(userId: string, data: CreateFolderData) {
    await this.ensurePrototypeUser();
    
    const folder = await prisma.folder.create({
      data: {
        userId,
        name: data.name,
        description: data.description,
        color: data.color,
      },
    });

    return this.formatFolder(folder);
  }

  async getFolders(userId: string) {
    await this.ensurePrototypeUser();
    
    const folders = await prisma.folder.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      include: {
        _count: {
          select: { cards: true },
        },
      },
    });

    return folders.map(folder => ({
      ...this.formatFolder(folder),
      cardCount: folder._count.cards,
    }));
  }

  async getFolderById(folderId: string, userId: string) {
    await this.ensurePrototypeUser();
    
    const folder = await prisma.folder.findFirst({
      where: {
        id: folderId,
        userId,
      },
      include: {
        _count: {
          select: { cards: true },
        },
      },
    });

    if (!folder) {
      throw new NotFoundError('Folder not found');
    }

    return {
      ...this.formatFolder(folder),
      cardCount: folder._count.cards,
    };
  }

  async updateFolder(folderId: string, userId: string, data: UpdateFolderData) {
    await this.ensurePrototypeUser();
    
    const folder = await prisma.folder.findFirst({
      where: {
        id: folderId,
        userId,
      },
    });

    if (!folder) {
      throw new NotFoundError('Folder not found');
    }

    const updated = await prisma.folder.update({
      where: { id: folderId },
      data: {
        name: data.name,
        description: data.description,
        color: data.color,
      },
    });

    return this.formatFolder(updated);
  }

  async deleteFolder(folderId: string, userId: string) {
    await this.ensurePrototypeUser();
    
    const folder = await prisma.folder.findFirst({
      where: {
        id: folderId,
        userId,
      },
    });

    if (!folder) {
      throw new NotFoundError('Folder not found');
    }

    // Delete folder (cards will have folderId set to null due to onDelete: SetNull)
    await prisma.folder.delete({
      where: { id: folderId },
    });
  }

  private formatFolder(folder: any) {
    return {
      id: folder.id,
      userId: folder.userId,
      name: folder.name,
      description: folder.description,
      color: folder.color,
      createdAt: folder.createdAt.toISOString(),
      updatedAt: folder.updatedAt.toISOString(),
    };
  }
}

export const foldersService = new FoldersService();

