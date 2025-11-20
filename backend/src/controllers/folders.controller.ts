import { Request, Response, NextFunction } from 'express';
import { foldersService } from '../services/folders.service';
import { z } from 'zod';

// Prototype mode: Use default userId
const DEFAULT_USER_ID = 'prototype-user-id';

const createFolderSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional(),
});

const updateFolderSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  description: z.string().max(500).optional().nullable(),
  color: z.string().regex(/^#[0-9A-Fa-f]{6}$/).optional().nullable(),
});

export const createFolder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;
    const validated = createFolderSchema.parse(req.body);
    const folder = await foldersService.createFolder(userId, validated);

    res.status(201).json({
      success: true,
      data: folder,
    });
  } catch (error) {
    next(error);
  }
};

export const getFolders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;
    const folders = await foldersService.getFolders(userId);

    res.json({
      success: true,
      data: folders,
    });
  } catch (error) {
    next(error);
  }
};

export const getFolderById = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;
    const folderId = req.params.id;
    const folder = await foldersService.getFolderById(folderId, userId);

    res.json({
      success: true,
      data: folder,
    });
  } catch (error) {
    next(error);
  }
};

export const updateFolder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;
    const folderId = req.params.id;
    const validated = updateFolderSchema.parse(req.body);
    const folder = await foldersService.updateFolder(folderId, userId, validated);

    res.json({
      success: true,
      data: folder,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteFolder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = DEFAULT_USER_ID;
    const folderId = req.params.id;
    await foldersService.deleteFolder(folderId, userId);

    res.json({
      success: true,
      message: 'Folder deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

