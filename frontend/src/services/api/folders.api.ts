import client from '../../api/client';
import { Folder } from '../../types';

export interface CreateFolderData {
  name: string;
  description?: string;
  color?: string;
}

export interface FoldersResponse {
  success: boolean;
  data: Folder[];
}

export interface FolderResponse {
  success: boolean;
  data: Folder;
}

export const foldersApi = {
  /**
   * Get all folders
   */
  getAll: async (): Promise<Folder[]> => {
    const response = await client.get<FoldersResponse>('/folders');
    return response.data.data;
  },

  /**
   * Get folder by ID
   */
  getById: async (id: string): Promise<Folder> => {
    const response = await client.get<FolderResponse>(`/folders/${id}`);
    return response.data.data;
  },

  /**
   * Create a new folder
   */
  create: async (data: CreateFolderData): Promise<Folder> => {
    const response = await client.post<FolderResponse>('/folders', data);
    return response.data.data;
  },

  /**
   * Update a folder
   */
  update: async (id: string, data: Partial<CreateFolderData>): Promise<Folder> => {
    const response = await client.put<FolderResponse>(`/folders/${id}`, data);
    return response.data.data;
  },

  /**
   * Delete a folder
   */
  delete: async (id: string): Promise<void> => {
    await client.delete(`/folders/${id}`);
  },
};

