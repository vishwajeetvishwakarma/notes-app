import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { authAPI, notesAPI } from '@/lib/api';
import { useAuthStore } from '@/store/authStore';
import { useNotesStore } from '@/store/notesStore';
import { UpdateNoteData } from '@/types';

// Auth hooks
export const useLogin = () => {
  const { login } = useAuthStore();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authAPI.login,
    onSuccess: async (data) => {
      // Get user info after successful login
      const user = await authAPI.getCurrentUser();
      login(user, data.access_token);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
};

export const useRegister = () => {
  return useMutation({
    mutationFn: authAPI.register,
  });
};

export const useLogout = () => {
  const { logout } = useAuthStore();
  const { clearNotes } = useNotesStore();
  const queryClient = useQueryClient();

  return () => {
    logout();
    clearNotes();
    queryClient.clear();
  };
};

// Notes hooks
export const useNotes = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: ['notes'],
    queryFn: () => notesAPI.getNotes(),
    enabled: isAuthenticated,
  });
};

export const useCreateNote = () => {
  const queryClient = useQueryClient();
  const { addNote } = useNotesStore();

  return useMutation({
    mutationFn: notesAPI.createNote,
    onSuccess: (data) => {
      addNote(data);
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
};

export const useUpdateNote = () => {
  const queryClient = useQueryClient();
  const { updateNote } = useNotesStore();

  return useMutation({
    mutationFn: ({ noteId, data }: { noteId: string; data: UpdateNoteData }) =>
      notesAPI.updateNote(noteId, data),
    onSuccess: (data) => {
      updateNote(data);
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
};

export const useDeleteNote = () => {
  const queryClient = useQueryClient();
  const { deleteNote } = useNotesStore();

  return useMutation({
    mutationFn: notesAPI.deleteNote,
    onSuccess: (_, noteId) => {
      deleteNote(noteId);
      queryClient.invalidateQueries({ queryKey: ['notes'] });
    },
  });
};
