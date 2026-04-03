export interface CreateUserModel {
  name: string;
  username: string;
  email?: string;
  password: string;
  role: 'admin' | 'editor';
  is_active?: boolean;
}