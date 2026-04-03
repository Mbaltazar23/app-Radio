import { AuthUserModel } from '../models/auth.model';

export interface BackgroundState {
  imageUrl: string;
}

export interface SessionState {
  user: AuthUserModel | null;
  isAuthenticated: boolean;
}