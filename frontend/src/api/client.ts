import axios, { AxiosInstance } from 'axios';
import * as SecureStore from 'expo-secure-store';

const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001/api';

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  get instance() {
    return this.client;
  }

  /**
   * Set authentication token in headers and secure storage
   */
  async setToken(token: string): Promise<void> {
    this.client.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    await SecureStore.setItemAsync('auth_token', token);
  }

  /**
   * Remove authentication token from headers and secure storage
   */
  async removeToken(): Promise<void> {
    delete this.client.defaults.headers.common['Authorization'];
    await SecureStore.deleteItemAsync('auth_token');
  }
}

// Prototype mode: No authentication required
export const apiClient = new ApiClient();
export default apiClient.instance;

