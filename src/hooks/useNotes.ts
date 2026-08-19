import { useState, useEffect, useCallback } from 'react';
import { UserNote } from '../types';
import { noteService } from '../services/noteService';

export function useNotes(userId?: string) {
  const [notes, setNotes] = useState<UserNote[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const refreshNotes = useCallback(async () => {
    setLoading(true);
    const data = await noteService.getNotes(userId);
    setNotes(data);
    setLoading(false);
  }, [userId]);

  useEffect(() => {
    refreshNotes();
  }, [refreshNotes]);

  const addNote = useCallback(
    async (note: Omit<UserNote, 'id' | 'createdAt' | 'updatedAt'>) => {
      const created = await noteService.addNote(note, userId);
      setNotes((prev) => [created, ...prev]);
      return created;
    },
    [userId]
  );

  const updateNote = useCallback(
    async (id: string, updates: Partial<Omit<UserNote, 'id' | 'createdAt'>>) => {
      await noteService.updateNote(id, updates, userId);
      setNotes((prev) =>
        prev.map((n) => (n.id === id ? { ...n, ...updates, updatedAt: new Date().toISOString() } : n))
      );
    },
    [userId]
  );

  const deleteNote = useCallback(
    async (id: string) => {
      await noteService.deleteNote(id, userId);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    },
    [userId]
  );

  return {
    notes,
    loading,
    refreshNotes,
    addNote,
    updateNote,
    deleteNote,
  };
}
