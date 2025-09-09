import React, { useState, useEffect } from 'react';
import { Note, CreateNoteData, UpdateNoteData } from '@/types';
import { Button, Input, Textarea, Modal } from '@/components/ui';

interface NoteEditorProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: CreateNoteData | UpdateNoteData) => void;
  note?: Note | null;
  isLoading?: boolean;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({
  isOpen,
  onClose,
  onSave,
  note = null,
  isLoading = false
}) => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});

  useEffect(() => {
    if (note) {
      setTitle(note.note_title || '');
      setContent(note.note_content || '');
    } else {
      setTitle('');
      setContent('');
    }
    setErrors({});
  }, [note, isOpen]);

  const validateForm = () => {
    const newErrors: { title?: string; content?: string } = {};
    
    if (!title.trim()) {
      newErrors.title = 'Title is required';
    } else if (title.trim().length > 255) {
      newErrors.title = 'Title must be less than 255 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = () => {
    if (!validateForm()) return;

    const noteData = {
      note_title: title.trim(),
      note_content: content.trim() || undefined
    };

    onSave(noteData);
  };

  const handleClose = () => {
    setTitle('');
    setContent('');
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={note ? 'Edit Note' : 'Create New Note'}
      size="lg"
    >
      <div className="space-y-6">
        <Input
          label="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter note title..."
          error={errors.title}
          maxLength={255}
        />

        <Textarea
          label="Note Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note here..."
          rows={12}
          error={errors.content}
          helperText="You can use plain text or basic formatting"
        />

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="text-sm text-gray-500">
            {content.length} characters
          </div>
          <div className="flex items-center space-x-3">
            <Button
              variant="outline"
              onClick={handleClose}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSave}
              isLoading={isLoading}
              disabled={!title.trim()}
            >
              {note ? 'Update Note' : 'Create Note'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};
