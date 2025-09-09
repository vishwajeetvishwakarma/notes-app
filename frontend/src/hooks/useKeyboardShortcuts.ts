import { useEffect } from 'react';

interface UseKeyboardShortcutsProps {
  onNewNote: () => void;
  onSearch: () => void;
  isEditorOpen: boolean;
  onCloseEditor: () => void;
}

export const useKeyboardShortcuts = ({
  onNewNote,
  onSearch,
  isEditorOpen,
  onCloseEditor
}: UseKeyboardShortcutsProps) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Ctrl/Cmd + N for new note
      if ((event.ctrlKey || event.metaKey) && event.key === 'n' && !isEditorOpen) {
        event.preventDefault();
        onNewNote();
      }

      // Ctrl/Cmd + K for search
      if ((event.ctrlKey || event.metaKey) && event.key === 'k' && !isEditorOpen) {
        event.preventDefault();
        onSearch();
      }

      // Escape to close modals
      if (event.key === 'Escape' && isEditorOpen) {
        onCloseEditor();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onNewNote, onSearch, isEditorOpen, onCloseEditor]);
};
