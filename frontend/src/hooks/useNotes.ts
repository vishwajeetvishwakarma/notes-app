import { Note, CreateNoteData, UpdateNoteData } from '@/types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import apiClient from '@/lib/apiClient';

// Notes API functions
const notesApi = {
  getNotes: async (): Promise<Note[]> => {
    const response = await apiClient.get('/notes/');
    return response.data;
  },

  createNote: async (note: CreateNoteData): Promise<Note> => {
    const response = await apiClient.post('/notes/', note);
    return response.data;
  },

  updateNote: async ({ id, ...note }: UpdateNoteData & { id: string }): Promise<Note> => {
    const response = await apiClient.put(`/notes/${id}`, note);
    return response.data;
  },

  deleteNote: async (id: string): Promise<void> => {
    await apiClient.delete(`/notes/${id}`);
  },

  getNote: async (id: string): Promise<Note> => {
    const response = await apiClient.get(`/notes/${id}`);
    return response.data;
  }
};

// Custom hooks for notes CRUD operations
export const useNotes = () => {
  return useQuery({
    queryKey: ['notes'],
    queryFn: notesApi.getNotes,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useNote = (id: string) => {
  return useQuery({
    queryKey: ['notes', id],
    queryFn: () => notesApi.getNote(id),
    enabled: !!id,
  });
};

export const useCreateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notesApi.createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
};

export const useUpdateNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notesApi.updateNote,
    onSuccess: (updatedNote) => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
      queryClient.invalidateQueries({ queryKey: ['notes', updatedNote.note_id] });
    },
  });
};

export const useDeleteNote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: notesApi.deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
};
