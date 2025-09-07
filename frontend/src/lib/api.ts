import apiClient from './apiClient';
import {
  AuthResponse,
  LoginCredentials,
  RegisterData,
  User,
  Note,
  CreateNoteData,
  UpdateNoteData,
} from '@/types';

// Auth API functions
export const authAPI = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await apiClient.post('/auth/login', credentials);
    return response.data;
  },

  register: async (userData: RegisterData): Promise<User> => {
    const response = await apiClient.post('/auth/register', userData);
    return response.data;
  },

  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get('/auth/me');
    return response.data;
  },

  verifyToken: async (): Promise<{ valid: boolean; user_id: string }> => {
    const response = await apiClient.get('/auth/verify-token');
    return response.data;
  },
};

// Notes API functions
export const notesAPI = {
  getNotes: async (skip: number = 0, limit: number = 100): Promise<Note[]> => {
    const response = await apiClient.get(`/notes/?skip=${skip}&limit=${limit}`);
    return response.data;
  },

  getNote: async (noteId: string): Promise<Note> => {
    const response = await apiClient.get(`/notes/${noteId}`);
    return response.data;
  },

  createNote: async (noteData: CreateNoteData): Promise<Note> => {
    const response = await apiClient.post('/notes/', noteData);
    return response.data;
  },

  updateNote: async (noteId: string, noteData: UpdateNoteData): Promise<Note> => {
    const response = await apiClient.put(`/notes/${noteId}`, noteData);
    return response.data;
  },

  deleteNote: async (noteId: string): Promise<void> => {
    await apiClient.delete(`/notes/${noteId}`);
  },
};
