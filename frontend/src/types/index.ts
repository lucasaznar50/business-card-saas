export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt?: string;
}

export interface Folder {
  id: string;
  userId: string;
  name: string;
  description?: string;
  color?: string;
  cardCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface BusinessCard {
  id: string;
  userId: string;
  folderId?: string | null;
  folder?: {
    id: string;
    name: string;
    color?: string;
  } | null;
  imageUrl: string;
  contactName?: string;
  company?: string;
  jobTitle?: string;
  email?: string;
  phone?: string;
  website?: string;
  note?: string;
  tags: string[];
  latitude?: number;
  longitude?: number;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface CardsListResponse {
  data: BusinessCard[];
  pagination?: PaginationMeta;
}

