import { create } from 'zustand';
import { Note } from '@/types';

interface NotesState {
  notes: Note[];
  selectedNote: Note | null;
  isLoading: boolean;
  error: string | null;
  setNotes: (notes: Note[]) => void;
  addNote: (note: Note) => void;
  updateNote: (note: Note) => void;
  deleteNote: (noteId: string) => void;
  selectNote: (note: Note | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearNotes: () => void;
}

export const useNotesStore = create<NotesState>((set, get) => ({
  notes: [],
  selectedNote: null,
  isLoading: false,
  error: null,
  setNotes: (notes: Note[]) => {
    set({ notes, error: null });
  },
  addNote: (note: Note) => {
    set((state) => ({
      notes: [note, ...state.notes],
      error: null,
    }));
  },
  updateNote: (updatedNote: Note) => {
    set((state) => ({
      notes: state.notes.map((note) =>
        note.note_id === updatedNote.note_id ? updatedNote : note
      ),
      selectedNote:
        state.selectedNote?.note_id === updatedNote.note_id
          ? updatedNote
          : state.selectedNote,
      error: null,
    }));
  },
  deleteNote: (noteId: string) => {
    set((state) => ({
      notes: state.notes.filter((note) => note.note_id !== noteId),
      selectedNote:
        state.selectedNote?.note_id === noteId ? null : state.selectedNote,
      error: null,
    }));
  },
  selectNote: (note: Note | null) => {
    set({ selectedNote: note });
  },
  setLoading: (isLoading: boolean) => {
    set({ isLoading });
  },
  setError: (error: string | null) => {
    set({ error });
  },
  clearNotes: () => {
    set({
      notes: [],
      selectedNote: null,
      error: null,
    });
  },
}));
