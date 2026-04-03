import { CreateUserModel } from '../models/user.model';
import { apiService } from './api.service';

export const userService = {
  async listUsers() {
    return apiService('/users', {
      method: 'GET',
      requiresAuth: true,
    });
  },

  async createUser(payload: CreateUserModel) {
    return apiService('/users', {
      method: 'POST',
      requiresAuth: true,
      body: JSON.stringify(payload),
    });
  },
};