import { getSupabase } from './supabaseClient';
import { UserNote } from '../types';
import { LocalStorageService } from './storage';

export const noteService = {
  async getNotes(userId?: string): Promise<UserNote[]> {
    const client = getSupabase();
    if (!client || !userId || userId === 'local-demo-user') {
      return LocalStorageService.getNotes();
    }

    try {
      const { data, error } = await client
        .from('notes')
        .select('*')
        .eq('user_id', userId)
        .order('updated_at', { ascending: false });

      if (error || !data) {
        return LocalStorageService.getNotes();
      }

      const notes: UserNote[] = data.map((d: any) => ({
        id: d.id,
        title: d.title,
        text: d.content,
        biblicalReference: d.reference,
        tags: d.tags || [],
        color: d.color || '#C5A059',
        createdAt: d.created_at,
        updatedAt: d.updated_at,
      }));

      LocalStorageService.saveNotes(notes);
      return notes;
    } catch {
      return LocalStorageService.getNotes();
    }
  },

  async addNote(
    note: Omit<UserNote, 'id' | 'createdAt' | 'updatedAt'>,
    userId?: string
  ): Promise<UserNote> {
    const client = getSupabase();
    const localNote = LocalStorageService.addNote(note);

    if (!client || !userId || userId === 'local-demo-user') {
      return localNote;
    }

    try {
      const { data, error } = await client
        .from('notes')
        .insert({
          user_id: userId,
          title: note.title,
          content: note.text,
          reference: note.biblicalReference,
          tags: note.tags,
          color: note.color || '#C5A059',
        })
        .select()
        .single();

      if (!error && data) {
        return {
          id: data.id,
          title: data.title,
          text: data.content,
          biblicalReference: data.reference,
          tags: data.tags || [],
          color: data.color || '#C5A059',
          createdAt: data.created_at,
          updatedAt: data.updated_at,
        };
      }
    } catch (e) {
      console.warn('Erro ao inserir nota no Supabase:', e);
    }

    return localNote;
  },

  async updateNote(
    id: string,
    updates: Partial<Omit<UserNote, 'id' | 'createdAt'>>,
    userId?: string
  ): Promise<void> {
    const client = getSupabase();
    LocalStorageService.updateNote(id, updates);

    if (!client || !userId || userId === 'local-demo-user') {
      return;
    }

    try {
      await client
        .from('notes')
        .update({
          title: updates.title,
          content: updates.text,
          reference: updates.biblicalReference,
          tags: updates.tags,
          color: updates.color,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .eq('user_id', userId);
    } catch (e) {
      console.warn('Erro ao atualizar nota no Supabase:', e);
    }
  },

  async deleteNote(id: string, userId?: string): Promise<void> {
    const client = getSupabase();
    LocalStorageService.deleteNote(id);

    if (!client || !userId || userId === 'local-demo-user') {
      return;
    }

    try {
      await client.from('notes').delete().eq('id', id).eq('user_id', userId);
    } catch (e) {
      console.warn('Erro ao remover nota no Supabase:', e);
    }
  },
};
