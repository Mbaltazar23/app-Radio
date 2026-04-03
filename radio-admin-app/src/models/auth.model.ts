export interface LoginFormModel {
  username: string;
  password: string;
}

export interface AuthUserModel {
  id: number;
  name: string;
  username: string;
  email?: string | null;
  role: 'admin' | 'editor';
  is_active: boolean;
}

export interface LoginResponseModel {
  message: string;
  token: string;
  user: AuthUserModel;
}