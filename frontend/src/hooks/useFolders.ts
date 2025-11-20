import { useState, useEffect, useCallback } from 'react';
import { foldersApi, CreateFolderData } from '../services/api/folders.api';
import { Folder } from '../types';

export const useFolders = () => {
  const [folders, setFolders] = useState<Folder[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchFolders = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await foldersApi.getAll();
      setFolders(data);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch folders');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFolders();
  }, [fetchFolders]);

  const createFolder = useCallback(async (data: CreateFolderData) => {
    try {
      const folder = await foldersApi.create(data);
      setFolders(prev => [folder, ...prev]);
      return folder;
    } catch (err: any) {
      throw new Error(err.response?.data?.error || 'Failed to create folder');
    }
  }, []);

  const updateFolder = useCallback(async (id: string, data: Partial<CreateFolderData>) => {
    try {
      const updated = await foldersApi.update(id, data);
      setFolders(prev => prev.map(f => f.id === id ? updated : f));
      return updated;
    } catch (err: any) {
      throw new Error(err.response?.data?.error || 'Failed to update folder');
    }
  }, []);

  const deleteFolder = useCallback(async (id: string) => {
    try {
      await foldersApi.delete(id);
      setFolders(prev => prev.filter(f => f.id !== id));
    } catch (err: any) {
      throw new Error(err.response?.data?.error || 'Failed to delete folder');
    }
  }, []);

  return {
    folders,
    loading,
    error,
    fetchFolders,
    createFolder,
    updateFolder,
    deleteFolder,
  };
};

