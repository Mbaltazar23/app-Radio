import { STORAGE_KEYS } from '../constants/app.constants';
import {
  AuthUserModel,
  LoginFormModel,
  LoginResponseModel,
} from '../models/auth.model';
import { apiService } from './api.service';
import { storageService } from './storage.service';

export const authService = {
  async login(data: LoginFormModel): Promise<AuthUserModel> {
    const response = await apiService<LoginResponseModel>('/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });

    console.log('LOGIN RESPONSE =>', response);

    if (!response?.token) {
      throw new Error('La API no devolvió un token válido');
    }

    if (!response?.user) {
      throw new Error('La API no devolvió el usuario autenticado');
    }

    await storageService.setItem(STORAGE_KEYS.token, response.token);
    await storageService.setItem(STORAGE_KEYS.user, JSON.stringify(response.user));

    return response.user;
  },

  async logout(): Promise<void> {
    try {
      await apiService('/logout', {
        method: 'POST',
        requiresAuth: true,
      });
    } catch (error) {}

    await storageService.removeItem(STORAGE_KEYS.token);
    await storageService.removeItem(STORAGE_KEYS.user);
  },

  async getCurrentUser(): Promise<AuthUserModel | null> {
    const token = await storageService.getItem(STORAGE_KEYS.token);

    if (!token) {
      return null;
    }

    try {
      const user = await apiService<AuthUserModel>('/me', {
        method: 'GET',
        requiresAuth: true,
      });

      await storageService.setItem(STORAGE_KEYS.user, JSON.stringify(user));
      return user;
    } catch (error) {
      await this.logout();
      return null;
    }
  },

  async getStoredUser(): Promise<AuthUserModel | null> {
    const value = await storageService.getItem(STORAGE_KEYS.user);
    return value ? JSON.parse(value) : null;
  },

  async hasSession(): Promise<boolean> {
    const token = await storageService.getItem(STORAGE_KEYS.token);
    return !!token;
  },
};